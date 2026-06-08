import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getAllPostSlugs, getPostBySlug } from '@/lib/posts';

export const revalidate = 60;

interface PageProps {
  params: { slug: string };
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date));
}

export async function generateStaticParams() {
  try {
    const slugs = await getAllPostSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps) {
  try {
    const post = await getPostBySlug(params.slug);
    if (!post) return { title: 'Post not found' };

    return {
      title: post.title,
      description: post.postFields?.seoDescription ?? post.excerpt.replace(/<[^>]*>/g, ''),
    };
  } catch {
    return { title: 'Post' };
  }
}

export default async function PostPage({ params }: PageProps) {
  let post = null;

  try {
    post = await getPostBySlug(params.slug);
  } catch {
    post = null;
  }

  if (!post) {
    notFound();
  }

  const image = post.featuredImage?.node;

  return (
    <article className="article container">
      <header className="article__header">
        {post.postFields?.subtitle ? (
          <p className="article__subtitle">{post.postFields.subtitle}</p>
        ) : null}
        <h1>{post.title}</h1>
        <p className="article__meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.postFields?.readingTime ? (
            <> · {post.postFields.readingTime} min read</>
          ) : null}
        </p>
      </header>

      {image ? (
        <Image
          src={image.sourceUrl}
          alt={image.altText ?? post.title}
          width={1100}
          height={620}
          priority
          style={{ borderRadius: '1rem', marginBottom: '2rem' }}
        />
      ) : null}

      <div
        className="article__content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
