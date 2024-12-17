// app/components/Comment.jsx
import { useState, useRef, useEffect } from "react";
import { useSession } from "next-auth/react";
import { formatDistanceToNow } from "date-fns";
import { adjustDate } from "@/app/utils/adjustDate";
import CommentForm from "./CommentForm";
import { BackgroundGradient } from "./ui/background-gradient";

export default function Comment({ comment, postId, onCommentAdded, children }) {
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

  return (
    <div className="comment-card flex flex-col">
      <BackgroundGradient>
        <div className="break-words rounded-lg border border-gray-700 bg-gray-900 p-5 shadow-sm">
          <div className="mb-2 flex items-center">
            {avatar?.url ? (
              <img
                src={avatar?.url}
                alt={name}
                className="mr-2 h-9 w-auto rounded-full"
              />
            ) : (
              <div className="avatar-placeholder mr-2 flex h-8 w-8 items-center justify-center rounded-full bg-blue-400 text-lg text-black">
                {name && <span>{name[0]}</span>}
              </div>
            )}
            <div>
              <p>
                <strong>{name}</strong>
                <span className="text-sm text-gray-400"> {formattedDate}</span>
              </p>
            </div>
          </div>
          <div dangerouslySetInnerHTML={{ __html: comment.content }} />
          <div className="mt-3 flex gap-2">
            {session && (
              <button
                onClick={handleReplyClick}
                className="cursor-pointer text-blue-400 hover:text-blue-500"
              >
                {showReplyForm ? "Cancel" : "Reply"}
              </button>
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
          {children && <div className="ml-5 mt-5 pl-5">{children}</div>}
        </div>
      </BackgroundGradient>
    </div>
  );
}
