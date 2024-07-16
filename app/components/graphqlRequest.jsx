// app/components/graphqlRequest.js
export default async function graphqlRequest(query) {
  const url = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
  const headers = { 'Content-Type': 'application/json' };

  try {
    const response = await fetch(url, {
      headers,
      method: 'POST',
      body: JSON.stringify(query),
    });

    const result = await response.json();
    if (!response.ok || result.errors) {
      console.error("GraphQL request error:", result.errors || result);
      throw new Error("Failed to fetch data from server");
    }
    return result;
  } catch (error) {
    console.error('Error in GraphQL request:', error);
    throw error;
  }
}
