import { useState, useEffect } from "react";
import Comment from "./Comment";
import { useSession } from "next-auth/react";

function CommentList({ comments, postId, onCommentAdded }) {
  const { data: session } = useSession();

  const [deletedComments, setDeletedComments] = useState(() => {
    const storedDeletedComments = localStorage.getItem("deletedComments");
    return storedDeletedComments ? JSON.parse(storedDeletedComments) : {};
  });

  useEffect(() => {
    localStorage.setItem("deletedComments", JSON.stringify(deletedComments));
  }, [deletedComments]);

  const handleDelete = (commentId, isOwner) => {
    if (isOwner) {
      setDeletedComments((prev) => ({
        ...prev,
        global: [...(prev.global || []), commentId],
      }));
    } else {
      setDeletedComments((prev) => ({
        ...prev,
        [session.user.email]: [
          ...(prev[session.user.email] || []),
          commentId,
        ],
      }));
    }
  };

  const nestComments = (commentList) => {
    const commentMap = {};

    commentList.forEach((comment) => {
      const isDeletedGlobally = deletedComments.global && deletedComments.global.includes(comment.id);
      const isDeletedLocally = deletedComments[session?.user.email] && deletedComments[session.user.email].includes(comment.id);

      if (!isDeletedGlobally && !isDeletedLocally) {
        commentMap[comment.id] = { ...comment, children: [] };
      }
    });

    const nestedComments = [];
    commentList.forEach((comment) => {
      if (!commentMap[comment.id]) return;

      if (comment.parentId && commentMap[comment.parentId]) {
        commentMap[comment.parentId].children.push(commentMap[comment.id]);
      } else {
        nestedComments.push(commentMap[comment.id]);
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