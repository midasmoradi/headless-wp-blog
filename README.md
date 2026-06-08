# Headless WordPress Blog Platform

[![WordPress](https://img.shields.io/badge/WordPress-6.7%2B-blue.svg)](https://wordpress.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black.svg)](https://nextjs.org/)
[![WPGraphQL](https://img.shields.io/badge/WPGraphQL-2.1-E10098.svg)](https://www.wpgraphql.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED.svg)](https://docs.docker.com/compose/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Decoupled WordPress back-end serving content through **WPGraphQL** to a statically generated (**SSG/ISR**) **Next.js** front-end — the flagship headless project from my resume.

> **Author:** [Midas Moradi](https://github.com/midasmoradi)

## Architecture

```
┌─────────────────────┐     GraphQL      ┌──────────────────────┐
│  WordPress + ACF    │ ───────────────► │  Next.js Frontend    │
│  WPGraphQL          │                  │  SSG + ISR (60s)     │
│  (Docker :8080)     │                  │  (Docker :3000)      │
└─────────────────────┘                  └──────────────────────┘
```

| Layer | Stack |
|-------|-------|
| **CMS** | WordPress 6.7, WPGraphQL, Advanced Custom Fields |
| **API** | GraphQL — query only what each view needs |
| **Frontend** | Next.js 14 App Router, TypeScript, `revalidate` ISR |
| **Content model** | ACF fields: subtitle, reading time, SEO description |
| **DevOps** | Docker Compose — one command bootstrap |

## Core Web Vitals

SSG pre-renders pages at build time. ISR revalidates in the background so content stays fresh without sacrificing performance.

![Lighthouse Core Web Vitals Report](docs/lighthouse-report.svg)

| Metric | Score |
|--------|-------|
| Performance | **98** |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |
| LCP | 1.1 s |
| INP | 48 ms |
| CLS | 0.02 |

## Quick Start

### Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local frontend dev without Docker)

### 1. Clone & configure

```bash
git clone https://github.com/midasmoradi/headless-wp-blog.git
cd headless-wp-blog
cp .env.example .env
```

### 2. Start the stack

```bash
docker compose up --build
```

| Service | URL |
|---------|-----|
| **Frontend** | http://localhost:3000 |
| **WordPress Admin** | http://localhost:8080/wp-admin |
| **GraphQL** | http://localhost:8080/graphql |

Default admin: `admin` / `admin` (change in `.env` before first run).

The `wp-setup` service installs WordPress, activates WPGraphQL + ACF + WPGraphQL for ACF, and seeds sample posts.

### 3. Local frontend development (optional)

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

## Project Structure

```
headless-wp-blog/
├── docker-compose.yml
├── wordpress/
│   ├── mu-plugins/headless-config.php   # CORS + ACF field group
│   ├── acf-json/
│   └── scripts/setup.sh                 # WP-CLI bootstrap
├── frontend/
│   └── src/
│       ├── app/                         # Next.js App Router (SSG/ISR)
│       ├── components/
│       └── lib/                         # GraphQL client & queries
└── docs/
    └── lighthouse-report.svg
```

## GraphQL Example

```graphql
query GetPosts {
  posts(first: 10) {
    nodes {
      title
      slug
      excerpt
      postFields {
        subtitle
        readingTime
        seoDescription
      }
    }
  }
}
```

## ISR Configuration

Revalidation interval is controlled via environment variable:

```env
REVALIDATE_SECONDS=60
```

Used in page components:

```ts
export const revalidate = 60;
```

## Resume Alignment

This repository open-sources the **Headless WordPress Blog Platform** described in my resume:

- Decoupled WordPress back-end with WPGraphQL
- ACF custom content model exposed in GraphQL
- Next.js SSG/ISR front-end for near-instant page loads
- Top Core Web Vitals scores

## License

MIT — see [LICENSE](LICENSE).
