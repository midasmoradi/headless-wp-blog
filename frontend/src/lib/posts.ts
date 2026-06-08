import { fetchGraphQL } from './graphql';
import { GET_ALL_SLUGS, GET_POST_BY_SLUG, GET_POSTS } from './queries';
import type { PostDetail, PostSummary } from './types';

interface PostsResponse {
  posts: { nodes: PostSummary[] };
}

interface PostResponse {
  post: PostDetail | null;
}

interface SlugsResponse {
  posts: { nodes: Array<{ slug: string }> };
}

export async function getPosts(first = 12): Promise<PostSummary[]> {
  const data = await fetchGraphQL<PostsResponse>(GET_POSTS, { first });
  return data.posts?.nodes ?? [];
}

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  const data = await fetchGraphQL<PostResponse>(GET_POST_BY_SLUG, { slug });
  return data.post ?? null;
}

export async function getAllPostSlugs(): Promise<string[]> {
  const data = await fetchGraphQL<SlugsResponse>(GET_ALL_SLUGS);
  return data.posts?.nodes.map((node) => node.slug) ?? [];
}
