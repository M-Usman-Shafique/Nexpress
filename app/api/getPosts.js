import { graphqlRequest } from "@/app/utils/graphqlRequest.js";

export async function getPosts() {
  const query = `
    {
      posts {
        nodes {
          id
          title
          uri
          date
          author {
            node {
              name
            }
          }
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
        }
      }
    }
  `;

  try {
    const response = await graphqlRequest({ query });
    return {
      posts: response.data.posts.nodes || [],  // Ensure it's an array
    };
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    throw error;
  }
}
