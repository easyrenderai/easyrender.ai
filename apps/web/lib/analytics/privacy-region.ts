import { CONFIG_VERSION, classifyCountry, type PrivacyRegion } from '@easyrender/core/attribution';
import { deployEnv, isDeployed } from '@easyrender/harness/deploy-env';
import { visitorCountry } from '@/lib/edge-headers';

type Environment = {
  DEPLOY_ENV?: string;
  VERCEL_ENV?: string;
  VERCEL?: string;
  NODE_ENV?: string;
  ANALYTICS_LOCAL_TEST?: string;
};
export function arePrivacyOverridesAllowed(env: Environment = process.env) {
  if (deployEnv(env) === 'production') return false;
  return (
    deployEnv(env) === 'preview' ||
    (!isDeployed(env) && (env.NODE_ENV !== 'production' || env.ANALYTICS_LOCAL_TEST === '1'))
  );
}
export function privacyRegion(
  headers: Headers,
  url?: string,
  env: Environment = process.env,
): PrivacyRegion {
  const query = url ? new URL(url).searchParams : null;
  const override = arePrivacyOverridesAllowed(env);
  const country =
    override && query?.has('__geo')
      ? query.get('__geo')
      : override && headers.has('x-test-country')
        ? headers.get('x-test-country')
        : visitorCountry(headers, env);
  return {
    ...classifyCountry(country),
    gpc: headers.get('sec-gpc') === '1',
    config_version: CONFIG_VERSION,
  };
}
