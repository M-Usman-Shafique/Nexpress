// // app/post/[uri]/fetch.jsx
// export async function getPostWithComments(uri, commentsAfter = null) {
//   const query = `
//       query GetPostByUri($uri: ID!, $commentsFirst: Int, $commentsAfter: String) {
//         post(id: $uri, idType: URI) {
//           id
//           title
//           content
//           featuredImage {
//             node {
//               sourceUrl
//               altText
//             }
//           }
//           comments(first: $commentsFirst, after: $commentsAfter) {
//             nodes {
//               id
//               content
//               date
//               parentId
//               author {
//                 node {
//                   id
//                   name
//                   email
//                   avatar {
//                     url
//                   }
//                 }
//               }
//             }
//             pageInfo {
//               endCursor
//               hasNextPage
//             }
//           }
//         }
//       }
//     `;

//   const variables = { uri, commentsFirst: 10, commentsAfter };

//   const res = await fetch(process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ query, variables }),
//   });

//   const responseBody = await res.json();
//   // console.log('GraphQL Response:', responseBody); // Log the response

//   if (responseBody && responseBody.data && responseBody.data.post) {
//     return responseBody.data.post;
//   } else {
//     throw new Error("Failed to fetch the post");
//   }
// }

// app/post/[uri]/fetch.jsx
export async function getPostWithCommentsAndAllPosts(uri, commentsAfter = null) {
  const query = `
    query GetPostByUri($uri: ID!, $commentsFirst: Int, $commentsAfter: String) {
      post(id: $uri, idType: URI) {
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
        comments(first: $commentsFirst, after: $commentsAfter) {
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
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
      posts {
        nodes {
          title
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
  `;

  const variables = { uri, commentsFirst: 10, commentsAfter };

  const res = await fetch(process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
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