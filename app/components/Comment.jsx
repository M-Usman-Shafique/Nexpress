import { useState, useRef, useEffect } from "react";
import { useSession } from "next-auth/react";
import { formatDistanceToNow } from "date-fns";
import { adjustDate } from "./utils/adjustDate";
import CommentForm from "./CommentForm";
import { deleteCommentMutation } from "./graphqlRequest";

function Comment({ comment, postId, onDelete, children, isOwner }) {
  const { name, avatar } = comment.author.node;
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

  const handleDelete = async () => {
    if (isOwner) {
      const deletedFromBackend = await deleteCommentMutation(comment.id);
      if (!deletedFromBackend) {
        alert("Failed to delete comment from backend.");
      }
      onDelete(comment.id, isOwner);
    } else if (onDelete) {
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