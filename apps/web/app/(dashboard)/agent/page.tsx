import { redirect } from 'next/navigation';

// The Agent is a sidebar now. The old address opens it beside Overview.
export default function AgentPage() {
  redirect('/dashboard?agent=1');
}
