import { getTranslations } from 'next-intl/server';
import { PostCard } from '@/components/blog/post-card';
import type { Locale } from '@/i18n/config';
import { postsOnTopics, type Topic } from '@/lib/blog/posts';

/**
 * The guides on a product page's subject, so the page links to them and a reader has somewhere to
 * go next. Renders nothing while no guide on those topics is out in that language.
 */
export async function TopicGuides({
  locale,
  topics,
  headingId,
  className = 'mt-16 space-y-6',
}: {
  locale: Locale;
  topics: readonly Topic[];
  headingId: string;
  className?: string;
}) {
  const posts = postsOnTopics(locale, topics, 3);
  if (posts.length === 0) return null;
  const t = await getTranslations({ locale, namespace: 'Blog' });
  return (
    <section className={className} aria-labelledby={headingId}>
      <h2 id={headingId} className="text-2xl font-semibold tracking-tight">
        {t('topicGuides.title')}
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
