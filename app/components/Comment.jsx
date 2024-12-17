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
        <div className="border border-gray-700 rounded-lg p-5 shadow-sm bg-gray-900 break-words">
          <div className="flex items-center mb-2">
            {avatar?.url ? (
              <img
                src={avatar?.url}
                alt={name}
                className="rounded-full w-auto h-9 mr-2"
              />
            ) : (
              <div className="avatar-placeholder bg-blue-400 text-black flex items-center justify-center text-lg rounded-full h-8 w-8 mr-2">
                <span>{name[0]}</span>
              </div>
            )}
            <div>
              <p>
                <strong>{name}</strong>
                <span className="text-gray-400 text-sm"> {formattedDate}</span>
              </p>
            </div>
          </div>
          <div dangerouslySetInnerHTML={{ __html: comment.content }} />
          <div className="flex gap-2 mt-3">
            {session && (
                <button
                  onClick={handleReplyClick}
                  className="text-blue-400 hover:text-blue-500 cursor-pointer"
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
          {children && <div className="ml-5 pl-5 mt-5">{children}</div>}
        </div>
      </BackgroundGradient>
    </div>
  );
}