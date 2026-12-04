import { redirect } from 'next/navigation';

// There is no Overview page: the Library is home.
export default function OverviewPage() {
  redirect('/library');
}
