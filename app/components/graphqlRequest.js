export async function graphqlRequest(query) {
  const url = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
  const headers = { "Content-Type": "application/json" };

  try {
    const response = await fetch(url, {
      headers,
      method: "POST",
      body: JSON.stringify(query),
    });

    const result = await response.json();
    if (!response.ok || result.errors) {
      console.error("GraphQL request error:", result.errors || result);
      throw new Error("Failed to fetch data from server");
    }
    return result;
  } catch (error) {
    console.error("Error in GraphQL request:", error);
    throw error;
  }
}

export async function getPosts() {
  const query = {
    query: `
    {
      posts {
        nodes {
          id
          title
          content
          uri
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
        }
      }
    }
    `,
  };

  return await graphqlRequest(query);
}

export async function createCommentMutation(
  author,
  authorEmail,
  postId,
  content,
  parentId = null
) {
  const mutation = {
    query: `
      mutation createComment(
        $author: String!,
        $authorEmail: String!,
        $clientMutationId: String!,
        $commentOn: Int!,
        $content: String!,
        $parent: ID
      ) {
        createComment(
          input: {
            author: $author,
            authorEmail: $authorEmail,
            clientMutationId: $clientMutationId,
            content: $content,
            commentOn: $commentOn,
            parent: $parent
          }
        ) {
          success
          comment {
            content
            approved
          }
        }
      }
    `,
    variables: {
      author,
      authorEmail,
      clientMutationId: "uniqueId",
      commentOn: postId,
      content: content.replace(/\n/g, "\\n"),
      parent: parentId,
    },
  };

  return await graphqlRequest(mutation);
}

export async function deleteCommentMutation(commentId) {
  const mutation = {
    query: `
      mutation deleteComment($id: ID!) {
        deleteComment(input: { id: $id }) {
          clientMutationId
          deletedId
        }
      }
    `,
    variables: { id: commentId },
  };

  return await graphqlRequest(mutation);
}
