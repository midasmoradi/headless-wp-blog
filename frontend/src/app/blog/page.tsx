import { PostCard } from '@/components/PostCard';
import { getPosts } from '@/lib/posts';
import type { PostSummary } from '@/lib/types';

export const revalidate = 60;

export const metadata = {
  title: 'Blog',
};

export default async function BlogPage() {
  let posts: PostSummary[] = [];

  try {
    posts = await getPosts(24);
  } catch {
    posts = [];
  }

  return (
    <section className="container">
      <div className="hero" style={{ paddingBottom: '1rem' }}>
        <h1>All Posts</h1>
        <p>Content fetched from WordPress via WPGraphQL with ACF custom fields.</p>
      </div>
      {posts.length ? (
        <div className="post-grid">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No posts available. Run <code>docker compose up</code> to bootstrap WordPress.</p>
        </div>
      )}
    </section>
  );
}
