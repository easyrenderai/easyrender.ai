import { type NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { requestOrigin } from '@/lib/request-origin';

export const dynamic = 'force-dynamic';

// /logout: sign out and go to the home page. A GET on purpose, so a person can type the address.
// The only thing a third party can do with it is end a session, which costs a sign in. The session
// cookie is cleared even when the server side session cannot be deleted (a database error).
export async function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL('/', requestOrigin(request)));
  response.headers.set('Cache-Control', 'private, no-store');
  try {
    const result = await auth().api.signOut({ headers: request.headers, returnHeaders: true });
    for (const cookie of result.headers.getSetCookie())
      response.headers.append('Set-Cookie', cookie);
  } catch {
    for (const cookie of request.cookies.getAll()) {
      if (!/session_token|session_data/.test(cookie.name)) continue;
      // Same attributes Better Auth set the cookie with. Without Secure a browser ignores the
      // expiry of a __Secure- cookie, so the prod session would survive the logout.
      response.cookies.set(cookie.name, '', {
        maxAge: 0,
        path: '/',
        httpOnly: true,
        sameSite: 'lax',
        secure: cookie.name.startsWith('__Secure-'),
      });
    }
  }
  return response;
}
