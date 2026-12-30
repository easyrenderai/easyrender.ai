import type { UploadSource } from '@easyrender/core/upload-pages';
import { captureBrowser } from '@/lib/analytics/browser';

/**
 * Why a photo chosen in the uploader did not start a preview. A closed list, so the event never
 * carries an error message, a file name or an address. Server codes not listed here are `server`.
 */
const REASONS = {
  bad_type: 'file_type',
  bad_image: 'unreadable',
  too_large: 'too_large',
  photo_too_large: 'too_large',
  photo_too_small: 'too_small',
  photo_aspect: 'shape',
  photo_blank: 'blank',
  bad_url: 'address',
  preview_limit: 'daily_limit',
  concurrent_limit: 'busy',
  rate_limit: 'rate_limit',
  bot_detected: 'bot_check',
  adult_content: 'not_accepted',
  upload_blocked: 'not_accepted',
} as const;

export type UploadFailureReason = (typeof REASONS)[keyof typeof REASONS] | 'network' | 'server';

/** The reason behind an error answer from `POST /api/renders`. */
export function uploadFailureReason(data: unknown): UploadFailureReason {
  if (typeof data !== 'object' || data === null || !('code' in data)) return 'server';
  const { code } = data;
  return typeof code === 'string' && Object.hasOwn(REASONS, code)
    ? REASONS[code as keyof typeof REASONS]
    : 'server';
}

export function captureUploadFailed(
  source: UploadSource,
  origin: 'file' | 'url',
  reason: UploadFailureReason,
) {
  return captureBrowser('photo_upload_failed', { source, photo_origin: origin, reason });
}
