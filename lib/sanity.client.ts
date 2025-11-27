import { createClient, type QueryParams } from 'next-sanity';

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = '2024-01-01'; // Use a valid YYYY-MM-DD date

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Set to true for production if you want faster caching
});

export async function sanityFetch<const QueryString extends string>({
  query,
  params = {},
}: {
  query: QueryString;
  params?: QueryParams;
}) {
  try {
    return await client.fetch(query, params, {
      cache: 'no-store', // Ensures fresh data on every fetch
    });
  } catch (error) {
    console.error('Sanity fetch error:', error);
    throw error;
  }
}