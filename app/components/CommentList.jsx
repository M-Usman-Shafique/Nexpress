import { useState, useEffect } from "react";
import Comment from "./Comment";
import { useSession } from "next-auth/react";

function CommentList({ comments, postId, onCommentAdded }) {
  const { data: session } = useSession();

  const [deletedComments, setDeletedComments] = useState(() => {
    const storedDeletedComments = localStorage.getItem("deletedComments");
    return Array.isArray(JSON.parse(storedDeletedComments)) ? JSON.parse(storedDeletedComments) : [];
  });

  const [userDeletedComments, setUserDeletedComments] = useState(() => {
    const storedUserDeletedComments = sessionStorage.getItem("userDeletedComments");
    return Array.isArray(JSON.parse(storedUserDeletedComments)) ? JSON.parse(storedUserDeletedComments) : [];
  });

  useEffect(() => {
    localStorage.setItem("deletedComments", JSON.stringify(deletedComments));
  }, [deletedComments]);

  useEffect(() => {
    sessionStorage.setItem("userDeletedComments", JSON.stringify(userDeletedComments));
  }, [userDeletedComments]);

  const handleDelete = (commentId, isOwner) => {
    if (isOwner) {
      setDeletedComments((prev) => [...prev, commentId]);
    } else {
      setUserDeletedComments((prev) => [...prev, commentId]);
    }
    console.log("Deleting comment locally:", commentId);
  };

  const isCommentDeleted = (commentId, isOwner) => {
    if (isOwner) {
      return deletedComments.includes(commentId);
    } else {
      return userDeletedComments.includes(commentId);
    }
  };

  const nestComments = (commentList) => {
    const commentMap = {};

    commentList.forEach((comment) => {
      if (!isCommentDeleted(comment.id, session && session.user.name === comment.author.node.name)) {
        commentMap[comment.id] = { ...comment, children: [] };
      }
    });

    const nestedComments = [];
    commentList.forEach((comment) => {
      if (!isCommentDeleted(comment.id, session && session.user.name === comment.author.node.name)) {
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
        isOwner={session && session.user.name === comment.author.node.name}
      >
        {comment.children && comment.children.length > 0 && renderComments(comment.children)}
      </Comment>
    ));
  };

  const nestedComments = nestComments(comments);

  return <div className="comment-list">{renderComments(nestedComments)}</div>;
}

export default CommentList;