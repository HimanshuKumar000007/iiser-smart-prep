import { useState, useEffect, useCallback } from 'react';
import { getApiBase } from '../lib/utils';

export interface Entitlement {
  isPro: boolean;
  status: 'FREE' | 'ACTIVE' | 'EXPIRED' | 'CANCELLED' | 'PAST_DUE';
  planId: string | null;
  startedAt: string | null;
  expiresAt: string | null;
  daysRemaining: number;
  loading: boolean;
}

const API_BASE = getApiBase();

let lastFetchTime = 0;
let lastFetchFailed = false;
let inFlightPromise: Promise<any> | null = null;
let sharedEntitlement: Entitlement | null = null;
const listeners = new Set<(next: Entitlement) => void>();

function publishEntitlement(next: Entitlement) {
  sharedEntitlement = next;
  listeners.forEach((listener) => listener(next));
}

function getInitialEntitlement(): Entitlement {
  if (sharedEntitlement) return sharedEntitlement;
  const token = typeof window !== 'undefined' ? localStorage.getItem('IAT_TOKEN') : null;
  const cachedPlan = typeof window !== 'undefined' ? (localStorage.getItem('IAT_PLAN') || 'FREE') : 'FREE';
  const isPro = cachedPlan.toUpperCase() === 'PRO';
  return {
    isPro,
    status: isPro ? 'ACTIVE' : 'FREE',
    planId: cachedPlan,
    startedAt: null,
    expiresAt: null,
    daysRemaining: 0,
    loading: !token ? false : true,
  };
}

export function useEntitlement() {
  const [entitlement, setEntitlement] = useState<Entitlement>(getInitialEntitlement);

  const refreshEntitlement = useCallback(async (forceArg?: boolean | Event) => {
    const force = forceArg === true;
    const token = localStorage.getItem('IAT_TOKEN');
    if (!token) {
      publishEntitlement({
        isPro: false,
        status: 'FREE',
        planId: null,
        startedAt: null,
        expiresAt: null,
        daysRemaining: 0,
        loading: false,
      });
      return;
    }

    // Throttle duplicate requests unless explicitly forced (e.g. right after Razorpay payment)
    const throttleMs = lastFetchFailed ? 60000 : 30000;
    if (!force && Date.now() - lastFetchTime < throttleMs && !inFlightPromise) {
      const latest = sharedEntitlement ? { ...sharedEntitlement, loading: false } : { ...getInitialEntitlement(), loading: false };
      setEntitlement(latest);
      return;
    }

    try {
      if (!inFlightPromise || force) {
        lastFetchTime = Date.now();
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 10000);
        inFlightPromise = fetch(`${API_BASE}/api/check-pro-status`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
          cache: 'no-store',
        }).finally(() => {
          window.clearTimeout(timeoutId);
          inFlightPromise = null;
        });
      }
      const res = await inFlightPromise;
      if (res.ok) {
        lastFetchFailed = false;
        const data = await res.json();
        const mappedPro = Boolean(data.isPro ?? (data.plan === 'PRO' || data.is_pro));
        const mappedStatus = data.status ?? (mappedPro ? 'ACTIVE' : 'FREE');

        if (typeof window !== 'undefined') {
          localStorage.setItem('IAT_PLAN', mappedPro ? 'PRO' : 'FREE');
        }

        publishEntitlement({
          isPro: mappedPro,
          status: mappedStatus as Entitlement['status'],
          planId: data.planId ?? data.plan ?? (mappedPro ? 'annual' : 'free'),
          startedAt: data.startedAt || null,
          expiresAt: data.expiresAt || null,
          daysRemaining: data.daysRemaining ?? 0,
          loading: false,
        });
      } else {
        lastFetchFailed = true;
        if (res.status === 401) {
          localStorage.removeItem('IAT_TOKEN');
        }
        publishEntitlement({
          isPro: false,
          status: 'FREE',
          planId: null,
          startedAt: null,
          expiresAt: null,
          daysRemaining: 0,
          loading: false,
        });
      }
    } catch (err) {
      lastFetchFailed = true;
      const fallback = getInitialEntitlement();
      publishEntitlement({
        ...fallback,
        loading: false,
      });
    }
  }, []);

  useEffect(() => {
    listeners.add(setEntitlement);
    refreshEntitlement();
    window.addEventListener('storage', refreshEntitlement);
    return () => {
      listeners.delete(setEntitlement);
      window.removeEventListener('storage', refreshEntitlement);
    };
  }, [refreshEntitlement]);

  return {
    ...entitlement,
    refresh: refreshEntitlement,
  };
}
