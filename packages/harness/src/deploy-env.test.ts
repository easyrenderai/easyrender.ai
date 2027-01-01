import { expect, it } from 'vitest';
import { deployEnv, isDeployed } from './deploy-env';

it('names the environment of our own servers first, then the one Vercel reports', () => {
  expect(deployEnv({ DEPLOY_ENV: 'production' })).toBe('production');
  expect(deployEnv({ VERCEL_ENV: 'preview' })).toBe('preview');
  expect(deployEnv({ DEPLOY_ENV: 'preview', VERCEL_ENV: 'production' })).toBe('preview');
});

it('never calls an unnamed server production', () => {
  expect(deployEnv({ NODE_ENV: 'production' })).toBeUndefined();
  expect(deployEnv({ DEPLOY_ENV: '', NODE_ENV: 'production' })).toBeUndefined();
});

it('knows a deployed server from a local one', () => {
  expect(isDeployed({ VERCEL: '1' })).toBe(true);
  expect(isDeployed({ DEPLOY_ENV: 'preview' })).toBe(true);
  expect(isDeployed({ NODE_ENV: 'production' })).toBe(false);
});
