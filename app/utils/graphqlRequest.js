// app/utils/grapgqlRequest.js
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
          date
          author {
            node {
              name
            }
          }
          categories {
            nodes {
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
    `,
  };

  return await graphqlRequest(query);
}

// export async function getPostWithCommentsAndAllPosts(
//   uri,
//   commentsAfter = null
// ) {
//   const query = `
//     query GetPostByUri($uri: ID!, $commentsFirst: Int, $commentsAfter: String) {
//       post(id: $uri, idType: URI) {
//         id
//         title
//         content
//         uri
//         date
//         author {
//           node {
//             name
//           }
//         }
//         categories {
//           nodes {
//             name
//           }
//         }
//         featuredImage {
//           node {
//             sourceUrl
//             altText
//           }
//         }
//         comments(first: $commentsFirst, after: $commentsAfter) {
//           nodes {
//             id
//             content
//             date
//             parentId
//             author {
//               node {
//                 id
//                 name
//                 email
//                 avatar {
//                   url
//                 }
//               }
//             }
//           }
//           pageInfo {
//             endCursor
//             hasNextPage
//           }
//         }
//       }
//       posts {
//         nodes {
//           title
//           uri
//           date
//           author {
//             node {
//               name
//             }
//           }
//           categories {
//             nodes {
//               name
//             }
//           }
//           featuredImage {
//             node {
//               sourceUrl
//               altText
//             }
//           }
//         }
//       }
//     }
//   `;

//   const variables = { uri, commentsFirst: 10, commentsAfter };

//   const res = await fetch(process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ query, variables }),
//   });

//   const responseBody = await res.json();

//   if (responseBody && responseBody.data) {
//     return {
//       post: responseBody.data.post,
//       allPosts: responseBody.data.posts.nodes,
//     };
//   } else {
//     throw new Error("Failed to fetch the post");
//   }
// }

export async function getPostWithCommentsAndAllPosts(uri, options = {}) {
  const query = `
    query GetPostByUri($uri: ID!, $commentsFirst: Int) {
      post(id: $uri, idType: URI) {
        id
        title
        content
        uri
        date
        author {
          node {
            name
          }
        }
        categories {
          nodes {
            name
          }
        }
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        comments(first: $commentsFirst) {
          nodes {
            id
            content
            date
            parentId
            author {
              node {
                id
                name
                email
                avatar {
                  url
                }
              }
            }
          }
        }
      }
      posts {
        nodes {
          title
          uri
          date
          author {
            node {
              name
            }
          }
          categories {
            nodes {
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

  const variables = { uri, commentsFirst: 1000 };

  const res = await fetch(process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
    ...options,
  });

  const responseBody = await res.json();

  if (responseBody && responseBody.data) {
    return {
      post: responseBody.data.post,
      allPosts: responseBody.data.posts.nodes,
    };
  } else {
    throw new Error("Failed to fetch the post");
  }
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
