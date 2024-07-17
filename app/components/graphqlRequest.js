// // app/components/graphqlRequest.js
// export async function createCommentMutation(
//   author,
//   authorEmail,
//   postId,
//   content,
//   parentId = null
// ) {
//   const mutation = {
//     query: `
//         mutation createComment(
//           $author: String!,
//           $authorEmail: String!,
//           $clientMutationId: String!,
//           $commentOn: Int!,
//           $content: String!,
//           $parent: ID
//         ) {
//           createComment(
//             input: {
//               author: $author,
//               authorEmail: $authorEmail,
//               clientMutationId: $clientMutationId,
//               content: $content,
//               commentOn: $commentOn,
//               parent: $parent
//             }
//           ) {
//             success
//             comment {
//               content
//               approved
//             }
//           }
//         }
//       `,
//     variables: {
//       author,
//       authorEmail,
//       clientMutationId: "uniqueId",
//       commentOn: postId,
//       content: content.replace(/\n/g, "\\n"),
//       parent: parentId,
//     },
//   };

//   return await graphqlRequest(mutation);
// }

// export async function graphqlRequest(query) {
//   const url = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
//   const headers = { "Content-Type": "application/json" };

//   try {
//     const response = await fetch(url, {
//       headers,
//       method: "POST",
//       body: JSON.stringify(query),
//     });

//     const result = await response.json();
//     if (!response.ok || result.errors) {
//       console.error("GraphQL request error:", result.errors || result);
//       throw new Error("Failed to fetch data from server");
//     }
//     return result;
//   } catch (error) {
//     console.error("Error in GraphQL request:", error);
//     throw error;
//   }
// }






// app/components/graphqlRequest.js
export async function graphqlRequest(query) {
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
        console.error('GraphQL request error:', result.errors || result);
        throw new Error('Failed to fetch data from server');
      }
      return result;
    } catch (error) {
      console.error('Error in GraphQL request:', error);
      throw error;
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
        clientMutationId: 'uniqueId',
        commentOn: postId,
        content: content.replace(/\n/g, '\\n'),
        parent: parentId,
      },
    };
  
    return await graphqlRequest(mutation);
  }
  
  export async function deleteComment(id) {
    const mutation = {
      query: `
        mutation DeleteComment($id: ID!) {
          deleteComment(input: { id: $id }) {
            deletedId
          }
        }
      `,
      variables: { id },
    };
  
    try {
      const result = await graphqlRequest(mutation);
      return result.data.deleteComment.deletedId;
    } catch (error) {
      console.error('Error deleting comment:', error);
      throw error;
    }
  }