import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container empty-state">
      <h1>404</h1>
      <p>Post not found.</p>
      <p>
        <Link href="/blog">Back to blog</Link>
      </p>
    </section>
  );
}
