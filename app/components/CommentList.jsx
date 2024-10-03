// app/components/CommentList.jsx
"use client";
import { useState, useEffect } from "react";
import Comment from "./Comment";
import { useSession } from "next-auth/react";

export default function CommentList({ comments, postId, onCommentAdded }) {
  const { data: session } = useSession();
  const userName = session?.user?.name;

  // Map comments by id and initialize empty children arrays
  const nestComments = (commentList) => {
    const commentMap = {};

    commentList.forEach((comment) => {
      commentMap[comment.id] = { ...comment, children: [] };
    });

    // Nest the comments based on parentId
    const nestedComments = [];
    commentList.forEach((comment) => {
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
      >
        {comment.children &&
          comment.children.length > 0 &&
          renderComments(comment.children)}
      </Comment>
    ));
  };

  const nestedComments = nestComments(comments);

  return (
    <div className="mt-5 flex flex-col">
      <div className="space-y-6">{renderComments(nestedComments)}</div>
    </div>
  );
}
