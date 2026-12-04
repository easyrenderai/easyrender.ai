import { redirect } from 'next/navigation';

// Product photos have no page of their own: a render's Photos tab makes them and the Library lists them.
export default function ProductViewsPage() {
  redirect('/library');
}
