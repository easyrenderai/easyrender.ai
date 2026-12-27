import { TRY_HREF } from '@/lib/site-navigation';

// Where "start another render" goes. Signed-in people begin in the app (the Library);
// sending them to `/` drops them on the marketing home. Visitors have no app, so they get the
// try page, where the upload is.
export function newRenderHref(isSignedIn: boolean): string {
  return isSignedIn ? '/library' : TRY_HREF;
}
