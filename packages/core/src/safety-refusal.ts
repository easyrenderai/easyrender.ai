// A provider's content moderation turning a photo or prompt away (Replicate E005, Gemini
// IMAGE_SAFETY and PROHIBITED_CONTENT). It is a normal terminal outcome, not a fault of ours: the
// render fails, is refunded under the usual policy and shows a neutral message. Matching is against
// the provider's error text, which is never stored or reported for these.
const SAFETY_REFUSAL: RegExp[] = [
  /\bE005\b/,
  /\b(?:IMAGE_SAFETY|IMAGE_PROHIBITED_CONTENT|PROHIBITED_CONTENT|SENSITIVE_CONTENT)\b/,
  /\b(?:flagged|blocked) (?:as sensitive|by (?:the |our )?(?:safety|content) (?:filters?|system|polic(?:y|ies)))/i,
  /\bsensitive content\b/i,
];

// What a refused render stores in `Render.error`, so the reader can tell it from a fault.
export const SAFETY_REFUSAL_ERROR = 'safety_refusal';

export function isSafetyRefusal(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return SAFETY_REFUSAL.some((pattern) => pattern.test(message));
}
