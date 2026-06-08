import Image from 'next/image';
import Link from 'next/link';
import type { PostSummary } from '@/lib/types';

function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date));
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

export function PostCard({ post }: { post: PostSummary }) {
  const image = post.featuredImage?.node;
  const subtitle = post.postFields?.subtitle;
  const readingTime = post.postFields?.readingTime;

  return (
    <article className="post-card">
      <Link href={`/blog/${post.slug}`}>
        {image ? (
          <Image
            className="post-card__image"
            src={image.sourceUrl}
            alt={image.altText ?? post.title}
            width={640}
            height={360}
          />
        ) : (
          <div className="post-card__image" />
        )}
        <div className="post-card__body">
          <div className="post-card__meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {readingTime ? <span>{readingTime} min read</span> : null}
          </div>
          <h2>{post.title}</h2>
          {subtitle ? <p>{subtitle}</p> : <p>{stripHtml(post.excerpt)}</p>}
        </div>
      </Link>
    </article>
  );
}
