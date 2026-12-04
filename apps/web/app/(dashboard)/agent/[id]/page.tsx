import { redirect } from 'next/navigation';

// The Agent is a sidebar now. A chat's old address opens it, on that chat, beside Overview.
export default async function AgentChatPage({ params }: PageProps<'/agent/[id]'>) {
  const { id } = await params;
  redirect(`/dashboard?agent=${encodeURIComponent(id)}`);
}
