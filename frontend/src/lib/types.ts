export interface PostFields {
  subtitle?: string | null;
  readingTime?: number | null;
  seoDescription?: string | null;
}

export interface FeaturedImage {
  sourceUrl: string;
  altText?: string | null;
}

export interface PostSummary {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  featuredImage?: { node: FeaturedImage } | null;
  postFields?: PostFields | null;
}

export interface PostDetail extends PostSummary {
  content: string;
}
