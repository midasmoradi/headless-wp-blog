import { PostCard } from '@/components/PostCard';
import { getPosts } from '@/lib/posts';
import { getRevalidateSeconds } from '@/lib/graphql';
import type { PostSummary } from '@/lib/types';

export const revalidate = 60;

export default async function HomePage() {
  let posts: PostSummary[] = [];

  try {
    posts = await getPosts(6);
  } catch {
    posts = [];
  }

  return (
    <>
      <section className="hero container">
        <h1>Headless WordPress Blog Platform</h1>
        <p>
          Decoupled WordPress back-end serving content through WPGraphQL to a statically
          generated Next.js front-end with ISR — built for top Core Web Vitals scores.
        </p>
        <div className="badge-row">
          <span className="badge">WordPress</span>
          <span className="badge">WPGraphQL</span>
          <span className="badge">ACF</span>
          <span className="badge">Next.js SSG/ISR</span>
          <span className="badge">Revalidate: {getRevalidateSeconds()}s</span>
        </div>
      </section>

      <section className="container">
        <h2>Latest Posts</h2>
        {posts.length ? (
          <div className="post-grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>Start Docker Compose to load posts from WordPress GraphQL.</p>
          </div>
        )}
      </section>
    </>
  );
}
