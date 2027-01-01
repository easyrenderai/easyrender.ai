import { deployEnv } from '@easyrender/harness/deploy-env';

// Read at call time so builds and tests do not need every secret.
export const config = {
  appUrl: () =>
    (process.env.APP_URL ?? process.env.BETTER_AUTH_URL ?? 'http://localhost:3000').replace(
      /\/$/,
      '',
    ),
  replicateToken: () => process.env.REPLICATE_API_TOKEN ?? '',
  // Runway builds the 3D model when Replicate cannot. Off until this is set; nothing else changes.
  runwaySecret: () => process.env.RUNWAYML_API_SECRET ?? '',
  // The Agent chat is off until this is set; the rest of the app does not need it.
  openrouterKey: () => process.env.OPENROUTER_API_KEY ?? '',
  // OpenRouter's Anthropic-compatible endpoint. Only tests and local mocks change it.
  openrouterUrl: () => process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api',
  // Read-only token for the private easyrenderai/harness repo. Without it the defaults are used.
  harnessToken: () => process.env.HARNESS_GITHUB_TOKEN ?? '',
  sheetEnabled: () => process.env.SHEET_ENABLED !== 'false',
  // Looks at each uploaded photo for explicit content before anything is generated. On by default;
  // it also needs OPENROUTER_API_KEY, and does nothing without it.
  photoScreenEnabled: () => process.env.PHOTO_SCREEN_ENABLED !== 'false',
  freePreviewsPerDay: () => Number(process.env.FREE_PREVIEWS_PER_DAY ?? 2),
  paidPreviewsPerDay: () => Number(process.env.PAID_PREVIEWS_PER_DAY ?? 30),
  isProduction: () => process.env.NODE_ENV === 'production' && deployEnv() !== 'preview',
  // Replicate can only call back a public https URL.
  webhookUrl: (path: string) => {
    const base = config.appUrl();
    return base.startsWith('https://') ? `${base}${path}` : undefined;
  },
};
