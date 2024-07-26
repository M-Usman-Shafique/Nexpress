// // app/components/CommentList.jsx
// "use client"
// import { useState, useEffect } from "react";
// import Comment from "./Comment";
// import { useSession } from "next-auth/react";
// import { getDeletedCommentsWithKeys, deleteCommentGlobally, deleteCommentLocally, removeObsoleteDeletedComments } from "@/services/commentsService";

// function CommentList({ comments, postId, onCommentAdded, onCommentDeleted }) {
//   const { data: session } = useSession();
//   const [globalDeletedComments, setGlobalDeletedComments] = useState([]);
//   const [localDeletedComments, setLocalDeletedComments] = useState([]);

//   useEffect(() => {
//     const fetchDeletedComments = async () => {
//       const globalData = await getDeletedCommentsWithKeys("global");
//       const localData = await getDeletedCommentsWithKeys("local", session?.user?.name);
      
//       setGlobalDeletedComments(globalData.ids || []);
//       setLocalDeletedComments(localData.ids || []);

//       // Get all comment IDs from backend
//       const fetchedCommentIds = comments.map(comment => comment.id);

//       // Find obsolete global deleted comment IDs
//       const obsoleteGlobalIds = globalData.ids.filter(id => !fetchedCommentIds.includes(id));
//       if (obsoleteGlobalIds.length > 0) {
//         await removeObsoleteDeletedComments("global", obsoleteGlobalIds);
//       }

//       // Find obsolete local deleted comment IDs
//       const obsoleteLocalIds = localData.ids.filter(id => !fetchedCommentIds.includes(id));
//       if (obsoleteLocalIds.length > 0) {
//         await removeObsoleteDeletedComments("local", obsoleteLocalIds, session?.user?.name);
//       }
//     };

//     fetchDeletedComments();
//   }, [session, comments]);

//   const handleDelete = async (commentId, isOwner) => {
//     if (isOwner) {
//       setGlobalDeletedComments((prev) => [...prev, commentId]);
//       await deleteCommentGlobally(commentId);
//     } else {
//       setLocalDeletedComments((prev) => [...prev, commentId]);
//       await deleteCommentLocally(commentId, session.user.name);
//     }

//     if (onCommentDeleted) {
//       await onCommentDeleted();
//     }
//   };

//   const nestComments = (commentList) => {
//     const commentMap = {};

//     commentList.forEach((comment) => {
//       if (
//         !globalDeletedComments.includes(comment.id) &&
//         !(
//           localDeletedComments.includes(comment.id) &&
//           session &&
//           session.user.name !== comment.author.node.name
//         )
//       ) {
//         commentMap[comment.id] = { ...comment, children: [] };
//       }
//     });

//     const nestedComments = [];
//     commentList.forEach((comment) => {
//       if (
//         !globalDeletedComments.includes(comment.id) &&
//         !(
//           localDeletedComments.includes(comment.id) &&
//           session &&
//           session.user.name !== comment.author.node.name
//         )
//       ) {
//         if (comment.parentId && commentMap[comment.parentId]) {
//           commentMap[comment.parentId].children.push(commentMap[comment.id]);
//         } else {
//           nestedComments.push(commentMap[comment.id]);
//         }
//       }
//     });

//     return nestedComments;
//   };

//   const renderComments = (comments) => {
//     return comments.map((comment) => (
//       <Comment
//         key={comment.id}
//         comment={comment}
//         postId={postId}
//         onCommentAdded={onCommentAdded}
//         onDelete={handleDelete}
//       >
//         {comment.children &&
//           comment.children.length > 0 &&
//           renderComments(comment.children)}
//       </Comment>
//     ));
//   };

//   const nestedComments = nestComments(comments);

//   return <div className="mt-10 flex flex-col gap-2">{renderComments(nestedComments)}</div>;
// }

// export default CommentList;







// app/components/CommentList.jsx
"use client"
import { useState, useEffect } from "react";
import Comment from "./Comment";
import { useSession } from "next-auth/react";
import { getDeletedCommentsWithKeys, deleteCommentGlobally, deleteCommentLocally, removeObsoleteDeletedComments, getCommentCount } from "@/services/commentsService";

function CommentList({ comments, postId, onCommentAdded, onCommentDeleted }) {
  const { data: session } = useSession();
  const [globalDeletedComments, setGlobalDeletedComments] = useState([]);
  const [localDeletedComments, setLocalDeletedComments] = useState([]);

  useEffect(() => {
    const fetchDeletedComments = async () => {
      const globalData = await getDeletedCommentsWithKeys("global");
      const localData = await getDeletedCommentsWithKeys("local", session?.user?.name);
      
      setGlobalDeletedComments(globalData.ids || []);
      setLocalDeletedComments(localData.ids || []);

      // Get all comment IDs from backend
      const fetchedCommentIds = comments.map(comment => comment.id);

      // Find obsolete global deleted comment IDs
      const obsoleteGlobalIds = globalData.ids.filter(id => !fetchedCommentIds.includes(id));
      if (obsoleteGlobalIds.length > 0) {
        await removeObsoleteDeletedComments("global", obsoleteGlobalIds);
      }

      // Find obsolete local deleted comment IDs
      const obsoleteLocalIds = localData.ids.filter(id => !fetchedCommentIds.includes(id));
      if (obsoleteLocalIds.length > 0) {
        await removeObsoleteDeletedComments("local", obsoleteLocalIds, session?.user?.name);
      }
    };

    fetchDeletedComments();
  }, [session, comments]);

  const handleDelete = async (commentId, isOwner) => {
    if (isOwner) {
      setGlobalDeletedComments((prev) => [...prev, commentId]);
      await deleteCommentGlobally(commentId);
    } else {
      setLocalDeletedComments((prev) => [...prev, commentId]);
      await deleteCommentLocally(commentId, session.user.name);
    }

    if (onCommentDeleted) {
      await onCommentDeleted();
    }
  };

  const nestComments = (commentList) => {
    const commentMap = {};

    commentList.forEach((comment) => {
      if (
        !globalDeletedComments.includes(comment.id) &&
        !(
          localDeletedComments.includes(comment.id) &&
          session &&
          session.user.name !== comment.author.node.name
        )
      ) {
        commentMap[comment.id] = { ...comment, children: [] };
      }
    });

    const nestedComments = [];
    commentList.forEach((comment) => {
      if (
        !globalDeletedComments.includes(comment.id) &&
        !(
          localDeletedComments.includes(comment.id) &&
          session &&
          session.user.name !== comment.author.node.name
        )
      ) {
        if (comment.parentId && commentMap[comment.parentId]) {
          commentMap[comment.parentId].children.push(commentMap[comment.id]);
        } else {
          nestedComments.push(commentMap[comment.id]);
        }
      }
    });

    return nestedComments;
  };

  const renderComments = (comments) => {
    return comments.map((comment) => (
      <Comment
        key={comment.id}
        comment={comment}
        postId={postId}
        onCommentAdded={onCommentAdded}
        onDelete={handleDelete}
      >
        {comment.children &&
          comment.children.length > 0 &&
          renderComments(comment.children)}
      </Comment>
    ));
  };

  const nestedComments = nestComments(comments);

  return <div className="mt-10 flex flex-col gap-2">{renderComments(nestedComments)}</div>;
}

export default CommentList;
