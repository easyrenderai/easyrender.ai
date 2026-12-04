import { redirect } from 'next/navigation';

// The Library is home. This address stays for the links, emails and apps that still point at it.
export default function DashboardPage() {
  redirect('/library');
}
