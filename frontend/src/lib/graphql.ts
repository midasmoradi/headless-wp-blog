const GRAPHQL_URL =
  process.env.WORDPRESS_GRAPHQL_URL ?? 'http://localhost:8080/graphql';

const REVALIDATE = Number(process.env.REVALIDATE_SECONDS ?? 60);

interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

export async function fetchGraphQL<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T> {
  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: REVALIDATE },
  });

  if (!response.ok) {
    throw new Error(`GraphQL request failed: ${response.status}`);
  }

  const json = (await response.json()) as GraphQLResponse<T>;

  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join(', '));
  }

  if (!json.data) {
    throw new Error('GraphQL response missing data');
  }

  return json.data;
}

export function getRevalidateSeconds(): number {
  return REVALIDATE;
}
