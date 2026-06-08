import Link from 'next/link';

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="brand">
          Headless<span>WP</span> Blog
        </Link>
        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
        </nav>
      </div>
    </header>
  );
}
