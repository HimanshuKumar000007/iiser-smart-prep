import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getApiBase(): string {
  const envUrl = (import.meta as any).env?.VITE_API_URL;
  if (envUrl) return String(envUrl).replace(/\/$/, '');
  if ((import.meta as any).env?.DEV) {
    // Route through Vite's same-origin proxy on desktop localhost AND mobile LAN/hotspot sessions
    if (typeof window !== 'undefined' && window.location?.origin) {
      return window.location.origin;
    }
    return 'http://localhost:5000';
  }
  if (typeof window !== 'undefined' && window.location?.hostname) {
    const h = window.location.hostname;
    if (/^(localhost|127\.0\.0\.1|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) {
      return `${window.location.protocol}//${h}:5000`;
    }
  }
  return 'https://api.iisersmartprep.space';
}
