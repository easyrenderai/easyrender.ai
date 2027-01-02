import { toNextJsHandler } from 'better-auth/next-js';
import { forwardChecked } from '@/lib/api-forward';
import { auth } from '@/lib/auth';
import { isBlockedBot } from '@/lib/bot-check';
import { BOTID_PROTECTED_ROUTES } from '@/lib/botid-routes';

const handler = () => toNextJsHandler(auth());

export const GET = (request: Request) => handler().GET(request);
export async function POST(request: Request) {
  const { pathname } = new URL(request.url);
  const isChecked = BOTID_PROTECTED_ROUTES.some((route) => route.path === pathname);
  return (isChecked && (await forwardChecked(request, isBlockedBot))) || handler().POST(request);
}
