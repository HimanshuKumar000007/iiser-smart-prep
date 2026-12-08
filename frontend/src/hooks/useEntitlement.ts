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

export function useEntitlement() {
  const [entitlement, setEntitlement] = useState<Entitlement>(() => {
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
      loading: !token ? false : true
    };
  });

  const refreshEntitlement = useCallback(async () => {
    const token = localStorage.getItem('IAT_TOKEN');
    if (!token) {
      setEntitlement({
        isPro: false,
        status: 'FREE',
        planId: null,
        startedAt: null,
        expiresAt: null,
        daysRemaining: 0,
        loading: false
      });
      return;
    }

    // Throttle duplicate requests: skip if fetched within 30s or failed within 60s
    const throttleMs = lastFetchFailed ? 60000 : 30000;
    if (Date.now() - lastFetchTime < throttleMs && !inFlightPromise) {
      setEntitlement(prev => ({ ...prev, loading: false }));
      return;
    }

    try {
      if (!inFlightPromise) {
        lastFetchTime = Date.now();
        inFlightPromise = fetch(`${API_BASE}/api/check-pro-status`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }).finally(() => {
          inFlightPromise = null;
        });
      }
      const res = await inFlightPromise;
      if (res.ok) {
        lastFetchFailed = false;
        const data = await res.json();
        const mappedPro = data.isPro ?? (data.plan === 'PRO' || data.is_pro);
        const mappedStatus = data.status ?? (mappedPro ? 'ACTIVE' : 'FREE');
        
        setEntitlement({
          isPro: mappedPro,
          status: mappedStatus as any,
          planId: data.planId ?? data.plan,
          startedAt: data.startedAt || null,
          expiresAt: data.expiresAt || null,
          daysRemaining: data.daysRemaining ?? 0,
          loading: false
        });
      } else {
        lastFetchFailed = true;
        if (res.status === 401) {
          localStorage.removeItem('IAT_TOKEN');
        }
        setEntitlement({
          isPro: false,
          status: 'FREE',
          planId: null,
          startedAt: null,
          expiresAt: null,
          daysRemaining: 0,
          loading: false
        });
      }
    } catch (err) {
      lastFetchFailed = true;
      setEntitlement(prev => ({ ...prev, isPro: false, status: 'FREE', loading: false }));
    }
  }, []);

  useEffect(() => {
    refreshEntitlement();
    window.addEventListener('storage', refreshEntitlement);
    return () => window.removeEventListener('storage', refreshEntitlement);
  }, [refreshEntitlement]);

  return {
    ...entitlement,
    refresh: refreshEntitlement
  };
}
