// app/components/commentList.js
"use client";
import { formatDistanceToNow } from "date-fns";
import { adjustDate } from "./utils/adjustDate";
import { CommentForm } from "./CommentForm";
import { useSession } from "next-auth/react";
import { useState, useRef, useEffect } from "react";

function Comment({ comment, children, postId, onCommentAdded }) {
  const { name, email, avatar } = comment.author.node;
  const adjustedDate = adjustDate(comment.date, 5);
  const formattedDate = formatDistanceToNow(adjustedDate, { addSuffix: true });
  const [showReplyForm, setShowReplyForm] = useState(false);
  const commentFormRef = useRef(null);
  const { data: session } = useSession();

  useEffect(() => {
    if (showReplyForm && commentFormRef.current) {
      commentFormRef.current.focusTextarea();
    }
  }, [showReplyForm]);

  const handleReplyClick = () => {
    setShowReplyForm(!showReplyForm);
  };

  const handleFormClose = () => {
    setShowReplyForm(false);
  };

  return (
    <div className="comment">
      <div className="comment-header">
        {avatar ? (
          <img src={avatar.url} alt={name} className="comment-avatar" />
        ) : (
          <div className="avatar-placeholder">{name[0]}</div>
        )}
        <div>
          <p>
            <strong>{name}</strong>
            <span> {formattedDate}</span>
          </p>
          {email && <p>{email}</p>}
        </div>
      </div>
      <div dangerouslySetInnerHTML={{ __html: comment.content }} />
      <div className="btn-cmnt">
      {session && (
          <>
            <button onClick={handleReplyClick} className="btn-reply">
              {showReplyForm ? "Cancel" : "Reply"}
            </button>
            {session.user.email === email && (
              <button onClick={handleDeleteClick} className="btn-delete">
                Delete
              </button>
            )}
          </>
        )}
      </div>
      {showReplyForm && (
        <CommentForm
          ref={commentFormRef}
          postUri={postId}
          parentId={comment.id}
          onCommentAdded={onCommentAdded}
          onFormClose={handleFormClose}
        />
      )}
      {children && <div className="comment-replies">{children}</div>}
    </div>
  );
}

export default function CommentList({ comments, postId, onCommentAdded }) {
  // console.log('Comments:', comments);
  const { data: session } = useSession();

  const nestComments = (commentList) => {
    const commentMap = {};

    // Initialize children array for each comment
    commentList.forEach((comment) => {
      commentMap[comment.id] = { ...comment, children: [] };
    });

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
    return comments
      .map((comment) => (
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

  return <div className="comment-list">{renderComments(nestedComments)}</div>;
}
