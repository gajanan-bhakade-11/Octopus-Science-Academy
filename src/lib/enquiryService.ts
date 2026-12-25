import type { EnquiryPayload } from '../types/academy';

export type EnquirySubmitStatus = 'submitted' | 'backend_unconfigured' | 'error';

export interface EnquirySubmitResult {
  status: EnquirySubmitStatus;
  message: string;
}

/**
 * Reads an optional backend endpoint configured via environment variables.
 * No fake success response is ever returned when the backend is absent or fails.
 */
export function getEnquiryApiUrl(): string | null {
  const raw = import.meta.env.VITE_ENQUIRY_API_URL as string | undefined;
  const trimmed = raw?.trim();
  return trimmed ? trimmed : null;
}

export function isBackendConfigured(): boolean {
  return Boolean(getEnquiryApiUrl());
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquirySubmitResult> {
  const endpoint = getEnquiryApiUrl();

  if (!endpoint) {
    return {
      status: 'backend_unconfigured',
      message:
        'Online form storage is not connected to a backend yet. Please send your pre-filled enquiry directly on WhatsApp or call us so the academy receives it immediately.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: `Could not submit your enquiry (server returned status ${response.status}). Please try again or use WhatsApp directly.`,
      };
    }

    return {
      status: 'submitted',
      message:
        'Thank you! Your enquiry has been securely received. The academy team will contact you shortly.',
    };
  } catch {
    return {
      status: 'error',
      message:
        'We could not reach the enquiry server. Please check your internet connection and retry, or send your enquiry via WhatsApp.',
    };
  }
}

export function validateIndianMobile(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 10) {
    return /^[6-9]\d{9}$/.test(digits);
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  return false;
}

export function validateEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}
