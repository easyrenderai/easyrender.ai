import Link from 'next/link';
import type { BlogPost } from '@/lib/blog/posts';

/**
 * The guides on a product page's subject, so the page links to them and a reader has somewhere to
 * go next. The page picks the guides (`postsOnTopics`) and the title; renders nothing without guides.
 */
export function TopicGuides({
  posts,
  title,
  headingId,
  className = 'mt-16 space-y-6',
}: {
  posts: BlogPost[];
  title: string;
  headingId: string;
  className?: string;
}) {
  if (posts.length === 0) return null;
  return (
    <section className={className} aria-labelledby={headingId}>
      <h2 id={headingId} className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.slug} className="space-y-2 rounded-xl border bg-card p-5">
            <Link
              href={post.path}
              className="font-medium text-balance underline-offset-4 hover:underline"
            >
              {post.title}
            </Link>
            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground text-pretty">
              {post.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
