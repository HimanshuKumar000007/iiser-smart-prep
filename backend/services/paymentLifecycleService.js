const crypto = require("crypto");
const { constantTimeHexMatch, normalizeEmail } = require("./authSecurityService");

/**
 * Authoritative Pro Pass Pricing & Validity Configuration.
 * Client requests cannot lower amount, switch currency, or select legacy discounted plans.
 */
const PRO_PASS_OFFER = Object.freeze({
  planId: "annual",
  amountInr: 599,
  amountPaise: 59900,
  originalAmountInr: 899,
  discountPercent: 33,
  isSale: true,
  currency: "INR",
  durationDays: 365,
  guaranteedUntilIso: "2027-07-15T23:59:59+05:30",
  description: "Pro Plan — Valid Until IAT 2027",
});

// In-memory lock keyed by paymentId so concurrent browser + webhook deliveries never double-extend expiry
const inFlightPaymentLocks = new Map();

async function withPaymentLock(paymentId, fn) {
  const key = String(paymentId || "");
  if (!key) return fn();
  while (inFlightPaymentLocks.has(key)) {
    try {
      await inFlightPaymentLocks.get(key);
    } catch {
      // ignore prior failure and acquire fresh turn
    }
  }
  const work = Promise.resolve().then(fn);
  inFlightPaymentLocks.set(key, work);
  try {
    return await work;
  } finally {
    if (inFlightPaymentLocks.get(key) === work) {
      inFlightPaymentLocks.delete(key);
    }
  }
}

function isMissingRelationOrColError(err) {
  if (!err) return false;
  const code = String(err.code || "");
  const msg = String(err.message || err.details || err.hint || "").toLowerCase();
  return (
    code === "42P01" ||
    code === "42703" ||
    code === "PGRST204" ||
    code === "PGRST205" ||
    msg.includes("does not exist") ||
    msg.includes("schema cache")
  );
}

function resolveAuthoritativeOffer(requestedPlanId) {
  const normalized = String(requestedPlanId || "annual").trim().toLowerCase();
  if (normalized && normalized !== "annual" && normalized !== "pro") {
    return null;
  }
  return PRO_PASS_OFFER;
}

function computeNextProExpiryIso(currentUser, now = new Date()) {
  if (currentUser?.is_pro && !currentUser?.plan_expiry) {
    // Preserve permanent admin/legacy lifetime grant
    return null;
  }
  let durationMs = PRO_PASS_OFFER.durationDays * 24 * 60 * 60 * 1000;
  const guaranteedTargetMs = new Date(PRO_PASS_OFFER.guaranteedUntilIso).getTime();
  const nowMs = now.getTime();
  if (nowMs + durationMs < guaranteedTargetMs) {
    durationMs = guaranteedTargetMs - nowMs;
  }
  const existingMs = currentUser?.plan_expiry ? new Date(currentUser.plan_expiry).getTime() : 0;
  const baseMs = currentUser?.is_pro && Number.isFinite(existingMs) && existingMs > nowMs ? existingMs : nowMs;
  return new Date(baseMs + durationMs).toISOString();
}

function verifyCheckoutSignature({ orderId, paymentId, signature, keySecret }) {
  if (!orderId || !paymentId || !signature || !keySecret) return false;
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
  return constantTimeHexMatch(signature, expected);
}

function verifyWebhookSignature({ rawBodyBuffer, signature, webhookSecret }) {
  if (!webhookSecret || !signature || !rawBodyBuffer) return false;
  const buf = Buffer.isBuffer(rawBodyBuffer) ? rawBodyBuffer : Buffer.from(String(rawBodyBuffer || ""), "utf8");
  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(buf)
    .digest("hex");
  return constantTimeHexMatch(signature, expected);
}

function validateCapturedPaymentTerms({ amountPaise, currency, status, expectedOrderId, actualOrderId }) {
  if (String(status || "").toLowerCase() !== "captured") {
    return { ok: false, code: "PAYMENT_NOT_CAPTURED", error: "Payment is not captured." };
  }
  if (Number(amountPaise) !== PRO_PASS_OFFER.amountPaise) {
    return { ok: false, code: "AMOUNT_MISMATCH", error: "Payment amount does not match Pro Pass price." };
  }
  if (String(currency || "").toUpperCase() !== PRO_PASS_OFFER.currency) {
    return { ok: false, code: "CURRENCY_MISMATCH", error: "Payment currency must be INR." };
  }
  if (expectedOrderId && actualOrderId && expectedOrderId !== actualOrderId) {
    return { ok: false, code: "ORDER_MISMATCH", error: "Payment does not belong to this order." };
  }
  return { ok: true };
}

async function resolveOrderOwner({ supabase, razorpayOrder, orderId }) {
  if (razorpayOrder?.notes?.user_id) {
    return {
      userId: String(razorpayOrder.notes.user_id),
      email: normalizeEmail(razorpayOrder.notes.email),
    };
  }
  try {
    const { data, error } = await supabase
      .from("razorpay_orders")
      .select("user_id, email")
      .eq("razorpay_order_id", orderId)
      .maybeSingle();
    if (!error && data?.user_id) {
      return { userId: String(data.user_id), email: normalizeEmail(data.email) };
    }
  } catch {
    // Non-fatal fallback
  }
  return { userId: null, email: normalizeEmail(razorpayOrder?.notes?.email) };
}

async function recordOrderCreated({ supabase, order, userId, userEmail }) {
  try {
    const { error } = await supabase.from("razorpay_orders").insert([
      {
        razorpay_order_id: order.id,
        user_id: userId,
        email: normalizeEmail(userEmail),
        plan_id: PRO_PASS_OFFER.planId,
        expected_amount: PRO_PASS_OFFER.amountPaise,
        currency: PRO_PASS_OFFER.currency,
        status: "created",
        activation_status: "pending",
      },
    ]);
    if (error && !isMissingRelationOrColError(error)) {
      console.warn("[Razorpay] Failed saving order record:", error.message);
    }
  } catch {
    // Ignore when razorpay_orders table is not yet migrated
  }
}

async function claimOrLoadPaymentRecord({ supabase, paymentRow }) {
  const { data: existing, error: fetchErr } = await supabase
    .from("payments")
    .select("*")
    .eq("razorpay_payment_id", paymentRow.razorpay_payment_id)
    .maybeSingle();

  if (fetchErr) throw fetchErr;
  if (existing) {
    return { alreadyCaptured: true, payment: existing };
  }

  const basePayload = {
    email: paymentRow.email,
    user_id: paymentRow.user_id,
    razorpay_order_id: paymentRow.razorpay_order_id,
    razorpay_payment_id: paymentRow.razorpay_payment_id,
    amount: paymentRow.amount,
    currency: paymentRow.currency,
    status: paymentRow.status || "captured",
    source: paymentRow.source,
    plan_id: paymentRow.plan_id || PRO_PASS_OFFER.planId,
    razorpay_event_id: paymentRow.razorpay_event_id || null,
    verified_at: paymentRow.verified_at || new Date().toISOString(),
    metadata: paymentRow.metadata || { activation_status: "pending" },
  };

  let { data: inserted, error: insertErr } = await supabase
    .from("payments")
    .insert([basePayload])
    .select()
    .maybeSingle();

  if (insertErr && isMissingRelationOrColError(insertErr)) {
    const legacyPayload = {
      email: basePayload.email,
      user_id: basePayload.user_id,
      razorpay_order_id: basePayload.razorpay_order_id,
      razorpay_payment_id: basePayload.razorpay_payment_id,
      amount: basePayload.amount,
      currency: basePayload.currency,
      status: basePayload.status,
      source: basePayload.source,
    };
    const retry = await supabase.from("payments").insert([legacyPayload]).select().maybeSingle();
    inserted = retry.data;
    insertErr = retry.error;
  }

  if (insertErr) {
    if (String(insertErr.code || "") === "23505" || /duplicate/i.test(String(insertErr.message || ""))) {
      const { data: winner } = await supabase
        .from("payments")
        .select("*")
        .eq("razorpay_payment_id", paymentRow.razorpay_payment_id)
        .maybeSingle();
      return { alreadyCaptured: true, payment: winner || paymentRow };
    }
    throw insertErr;
  }

  return { alreadyCaptured: false, payment: inserted || paymentRow };
}

async function activateCapturedPaymentAtomic({
  supabase,
  userId,
  userEmail,
  orderId,
  paymentId,
  amountPaise,
  currency,
  source,
  eventId = null,
}) {
  return withPaymentLock(paymentId, async () => {
    // Locate authoritative user row cleanly
    let userQuery = supabase
      .from("users")
      .select("id, email, plan, is_pro, plan_expiry, payment_id, entitlement_source");
    if (userId) {
      userQuery = userQuery.eq("id", userId);
    } else if (userEmail) {
      userQuery = userQuery.eq("email", normalizeEmail(userEmail));
    } else {
      throw { status: 400, message: "No user identifier associated with payment" };
    }

    let { data: currentUser, error: userErr } = await userQuery.maybeSingle();
    if (userErr && isMissingRelationOrColError(userErr)) {
      let fallbackQ = supabase.from("users").select("id, email, plan, is_pro, plan_expiry, payment_id");
      fallbackQ = userId ? fallbackQ.eq("id", userId) : fallbackQ.eq("email", normalizeEmail(userEmail));
      const retry = await fallbackQ.maybeSingle();
      currentUser = retry.data;
      userErr = retry.error;
    }
    if (userErr) throw userErr;
    if (!currentUser && userId && userEmail) {
      const byEmail = await supabase
        .from("users")
        .select("id, email, plan, is_pro, plan_expiry, payment_id")
        .eq("email", normalizeEmail(userEmail))
        .maybeSingle();
      currentUser = byEmail.data;
    }
    if (!currentUser) {
      throw { status: 404, message: "User account for payment not found" };
    }

    const claim = await claimOrLoadPaymentRecord({
      supabase,
      paymentRow: {
        email: currentUser.email,
        user_id: currentUser.id,
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        amount: amountPaise,
        currency,
        status: "captured",
        source,
        plan_id: PRO_PASS_OFFER.planId,
        razorpay_event_id: eventId,
        verified_at: new Date().toISOString(),
        metadata: { activation_status: "pending" },
      },
    });

    // If this payment already claimed & activated user (and user is already linked to this paymentId), stay idempotent!
    const userAlreadyLinked = currentUser.payment_id === paymentId && currentUser.is_pro === true;
    if (claim.alreadyCaptured && userAlreadyLinked) {
      return {
        alreadyProcessed: true,
        activated: false,
        user: currentUser,
        planExpiry: currentUser.plan_expiry,
        payment: claim.payment,
      };
    }

    // Interrupted activation recovery (claim exists in DB, user wasn't updated yet) or first activation:
    const newExpiryIso = computeNextProExpiryIso(currentUser);
    const updatePayload = {
      plan: PRO_PASS_OFFER.planId,
      is_pro: true,
      payment_id: paymentId,
      plan_expiry: newExpiryIso,
      entitlement_source: "paid_razorpay",
    };

    let { error: updateErr } = await supabase
      .from("users")
      .update(updatePayload)
      .eq("id", currentUser.id);

    if (updateErr && isMissingRelationOrColError(updateErr)) {
      const legacyPayload = {
        plan: updatePayload.plan,
        is_pro: updatePayload.is_pro,
        payment_id: updatePayload.payment_id,
        plan_expiry: updatePayload.plan_expiry,
      };
      const retry = await supabase.from("users").update(legacyPayload).eq("id", currentUser.id);
      updateErr = retry.error;
    }

    if (updateErr) {
      // Leave claim recoverable so webhook retry / verification retry can heal cleanly without double extension
      throw updateErr;
    }

    // Update order/payment completion markers (best effort; non-fatal if pre-migration)
    try {
      await supabase
        .from("razorpay_orders")
        .update({
          status: "captured",
          razorpay_payment_id: paymentId,
          activation_status: "completed",
          updated_at: new Date().toISOString(),
        })
        .eq("razorpay_order_id", orderId);
    } catch {
      // Ignore if table not present
    }
    try {
      await supabase
        .from("payments")
        .update({ metadata: { activation_status: "completed" } })
        .eq("razorpay_payment_id", paymentId);
    } catch {
      // Ignore if metadata column absent
    }

    return {
      alreadyProcessed: false,
      activated: true,
      recoveredInterruptedActivation: claim.alreadyCaptured && !userAlreadyLinked,
      user: { ...currentUser, ...updatePayload },
      planExpiry: newExpiryIso,
      payment: claim.payment,
    };
  });
}

async function handleFailedPayment({ supabase, orderId, paymentId, userId, userEmail, reason }) {
  try {
    await supabase
      .from("razorpay_orders")
      .update({
        status: "failed",
        razorpay_payment_id: paymentId || null,
        activation_status: "failed",
        metadata: { reason: reason || "payment_failed" },
        updated_at: new Date().toISOString(),
      })
      .eq("razorpay_order_id", orderId);
  } catch {
    // Ignore if table absent
  }
  return { recorded: true, orderId, paymentId, userId, email: normalizeEmail(userEmail) };
}

async function handleRefundReversal({ supabase, paymentId, refundId = null, eventId = null }) {
  if (!paymentId) return { refunded: false, reason: "MISSING_PAYMENT_ID" };
  return withPaymentLock(paymentId, async () => {
    const { data: payRow } = await supabase
      .from("payments")
      .select("*")
      .eq("razorpay_payment_id", paymentId)
      .maybeSingle();

    const nowIso = new Date().toISOString();
    if (payRow) {
      let { error: updPayErr } = await supabase
        .from("payments")
        .update({
          status: "refunded",
          refunded_at: nowIso,
          refund_id: refundId,
          razorpay_event_id: eventId || payRow.razorpay_event_id || null,
        })
        .eq("razorpay_payment_id", paymentId);

      if (updPayErr && isMissingRelationOrColError(updPayErr)) {
        await supabase
          .from("payments")
          .update({ status: "refunded" })
          .eq("razorpay_payment_id", paymentId);
      }
    }

    // Revoke Pro ONLY for users whose currently bound payment_id matches the refunded payment
    const { data: linkedUsers } = await supabase
      .from("users")
      .select("id, email, payment_id, entitlement_source")
      .eq("payment_id", paymentId);

    let revokedCount = 0;
    for (const u of linkedUsers || []) {
      const { error: revokeErr } = await supabase
        .from("users")
        .update({
          plan: "FREE",
          is_pro: false,
          plan_expiry: null,
        })
        .eq("id", u.id)
        .eq("payment_id", paymentId);
      if (!revokeErr) revokedCount += 1;
    }

    if (payRow?.razorpay_order_id) {
      try {
        await supabase
          .from("razorpay_orders")
          .update({ status: "refunded", activation_status: "revoked", updated_at: nowIso })
          .eq("razorpay_order_id", payRow.razorpay_order_id);
      } catch {
        // Ignore if table absent
      }
    }

    return { refunded: true, paymentId, revokedCount };
  });
}

async function claimWebhookEvent({ supabase, eventId, eventType, orderId, paymentId, rawBodyBuffer }) {
  if (!eventId) return { duplicate: false, persisted: false };
  const payloadHash = crypto
    .createHash("sha256")
    .update(Buffer.isBuffer(rawBodyBuffer) ? rawBodyBuffer : Buffer.from(String(rawBodyBuffer || ""), "utf8"))
    .digest("hex");

  try {
    const { error } = await supabase.from("razorpay_webhook_events").insert([
      {
        event_id: eventId,
        event_type: eventType,
        razorpay_order_id: orderId || null,
        razorpay_payment_id: paymentId || null,
        payload_hash: payloadHash,
        status: "processing",
      },
    ]);
    if (!error) return { duplicate: false, persisted: true };
    if (String(error.code || "") === "23505" || /duplicate/i.test(String(error.message || ""))) {
      const { data: existing } = await supabase
        .from("razorpay_webhook_events")
        .select("status")
        .eq("event_id", eventId)
        .maybeSingle();
      if (existing?.status === "failed") {
        // Allow retry after interrupted processing
        await supabase
          .from("razorpay_webhook_events")
          .update({ status: "processing", error_message: null })
          .eq("event_id", eventId);
        return { duplicate: false, persisted: true };
      }
      return { duplicate: true, persisted: true };
    }
    if (isMissingRelationOrColError(error)) {
      return { duplicate: false, persisted: false };
    }
  } catch {
    // Fallback gracefully
  }
  return { duplicate: false, persisted: false };
}

async function finishWebhookEvent({ supabase, eventId, status, errorMessage = null }) {
  if (!eventId) return;
  try {
    await supabase
      .from("razorpay_webhook_events")
      .update({
        status,
        error_message: errorMessage,
        processed_at: new Date().toISOString(),
      })
      .eq("event_id", eventId);
  } catch {
    // Ignore when table absent
  }
}

module.exports = {
  PRO_PASS_OFFER,
  resolveAuthoritativeOffer,
  computeNextProExpiryIso,
  verifyCheckoutSignature,
  verifyWebhookSignature,
  validateCapturedPaymentTerms,
  resolveOrderOwner,
  recordOrderCreated,
  activateCapturedPaymentAtomic,
  handleFailedPayment,
  handleRefundReversal,
  claimWebhookEvent,
  finishWebhookEvent,
};
