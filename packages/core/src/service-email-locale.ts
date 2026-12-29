const SERVICE_EMAIL_LOCALES = ['en', 'es', 'de', 'fr', 'it', 'pt'] as const;
export type ServiceEmailLocale = (typeof SERVICE_EMAIL_LOCALES)[number];

export function isServiceEmailLocale(value: unknown): value is ServiceEmailLocale {
  return typeof value === 'string' && (SERVICE_EMAIL_LOCALES as readonly string[]).includes(value);
}

/** The language chosen in the app, else the one of the first landing page recorded, else English. */
export function accountLocale(
  chosen: unknown,
  ...touches: Array<{ landing_path: string | null }>
): ServiceEmailLocale {
  if (isServiceEmailLocale(chosen)) return chosen;
  const landing = touches.find((touch) => touch.landing_path !== null)?.landing_path;
  const fromLanding = (landing ?? '').split('/')[1];
  return isServiceEmailLocale(fromLanding) ? fromLanding : 'en';
}
