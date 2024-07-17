// app/components/Comment.jsx
import { useState, useRef, useEffect } from "react";
import { useSession } from "next-auth/react";
import { formatDistanceToNow } from "date-fns";
import { adjustDate } from "./utils/adjustDate";
import CommentForm from "./CommentForm";

function Comment({ comment, postId, onDelete, isOwner, children }) {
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

  const handleDelete = () => {
    if (onDelete) {
      onDelete(comment.id, isOwner);
    }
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
            <button onClick={handleDelete} className="btn-delete">
              Delete
            </button>
          </>
        )}
      </div>
      {showReplyForm && (
        <CommentForm
          ref={commentFormRef}
          postUri={postId}
          parentId={comment.id}
          onCommentAdded={() => {}}
          onFormClose={handleFormClose}
        />
      )}
      {children && <div className="comment-replies">{children}</div>}
    </div>
  );
}

export default Comment;