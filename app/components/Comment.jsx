// // app/components/Comment.jsx
// import { useState, useRef, useEffect } from "react";
// import { useSession } from "next-auth/react";
// import { useAuth } from "../outh/AuthProvider";
// import { formatDistanceToNow } from "date-fns";
// import { adjustDate } from "@/app/utils/adjustDate";
// import CommentForm from "./CommentForm";
// import ConfirmDialog from "@/app/components/ui/ConfirmDialog";
// import { useToast } from "@/app/components/ui/use-toast";
// import { BackgroundGradient } from "./ui/background-gradient";

// function Comment({ comment, postId, onDelete, onCommentAdded, children }) {
//   const { name, avatar } = comment.author.node;
//   const adjustedDate = adjustDate(comment.date, 5);
//   const formattedDate = formatDistanceToNow(adjustedDate, { addSuffix: true });
//   const [showReplyForm, setShowReplyForm] = useState(false);
//   const commentFormRef = useRef(null);
//   const { data: session } = useSession();
//   const { user } = useAuth();
//   const isOwner = (session && session.user.name === name) || (user && user.displayName === name);
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const { toast } = useToast();

//   useEffect(() => {
//     if (showReplyForm && commentFormRef.current) {
//       commentFormRef.current.focusTextarea();
//     }
//   }, [showReplyForm]);

//   const handleReplyClick = () => {
//     setShowReplyForm(!showReplyForm);
//   };

//   const handleFormClose = () => {
//     setShowReplyForm(false);
//   };

//   const handleDelete = () => {
//     setIsDialogOpen(true);
//   };

//   const handleDeleteConfirm = () => {
//     onDelete(comment.id, isOwner);

//     toast({
//       variant: "success",
//       title: isOwner ? "Deleted:" : "Hidden:",
//       description: isOwner
//         ? "Comment deleted Successfully!"
//         : "Comment hidden successfully",
//     });

//     setIsDialogOpen(false);
//   };

//   const dialogMessage = isOwner
//     ? {
//         title: "Delete Comment",
//         body: "Are you sure you want to delete this comment?",
//         confirmText: "Delete",
//         cancelText: "Cancel",
//       }
//     : {
//         title: "Hide Comment",
//         body: "Are you sure you want to hide this comment?",
//         confirmText: "Hide",
//         cancelText: "Cancel",
//       };

//       const getAvatar = () => {
//         if (session && session.user.name === name && session.user.image) {
//           return session.user.image;
//         } else if (user && user.displayName === name && user.photoURL) {
//           return user.photoURL;
//         } else if (avatar.url) {
//           return avatar.url;
//         } else {
//           return null;
//         }
//       };

//       return (
//         <div className="comment-card flex flex-col">
//             <BackgroundGradient>
//               <div className="border border-gray-700 rounded-lg p-5 shadow-sm bg-gray-900 break-words">
//                 <div className="flex items-center mb-2">
//                 {getAvatar() ? (
//                     <img
//                       src={getAvatar()}
//                       alt={name}
//                       className="rounded-full w-auto h-9 mr-2"
//                     />
//                   ) : (
//                     <div className="avatar-placeholder">{name[0]}</div>
//                   )}
//                   <div>
//                     <p>
//                       <strong>{name}</strong>
//                       <span className="text-gray-400 text-sm"> {formattedDate}</span>
//                     </p>
//                   </div>
//                 </div>
//                 <div dangerouslySetInnerHTML={{ __html: comment.content }} />
//                 <div className="flex gap-2 mt-3">
//                 {(session || user) && (
//                     <>
//                       <button
//                         onClick={handleReplyClick}
//                         className="text-blue-400 hover:text-blue-500"
//                       >
//                         {showReplyForm ? "Cancel" : "Reply"}
//                       </button>
//                       <button
//                         onClick={handleDelete}
//                         className="text-red-400 hover:text-red-500"
//                       >
//                         Delete
//                       </button>
//                     </>
//                   )}
//                 </div>
//                 {showReplyForm && (
//                   <CommentForm
//                     ref={commentFormRef}
//                     postUri={postId}
//                     parentId={comment.id}
//                     onCommentAdded={onCommentAdded}
//                     onFormClose={handleFormClose}
//                   />
//                 )}
//                 {children && <div className="ml-5 pl-5 mt-5">{children}</div>}
//                 <ConfirmDialog
//                   isOpen={isDialogOpen}
//                   onClose={() => setIsDialogOpen(false)}
//                   onConfirm={handleDeleteConfirm}
//                   message={dialogMessage}
//                 />
//               </div>
//             </BackgroundGradient>
//         </div>
//       );
// }

// export default Comment;









import { useState, useRef, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useAuth } from "../outh/AuthProvider";
import { formatDistanceToNow } from "date-fns";
import { adjustDate } from "@/app/utils/adjustDate";
import CommentForm from "./CommentForm";
import ConfirmDialog from "@/app/components/ui/ConfirmDialog";
import { useToast } from "@/app/components/ui/use-toast";
import { BackgroundGradient } from "./ui/background-gradient";

function Comment({ comment, postId, onDelete, onCommentAdded, children }) {
  const { id, name, avatar } = comment.author.node;
  const adjustedDate = adjustDate(comment.date, 5);
  const formattedDate = formatDistanceToNow(adjustedDate, { addSuffix: true });
  const [showReplyForm, setShowReplyForm] = useState(false);
  const commentFormRef = useRef(null);
  const { data: session } = useSession();
  const { user } = useAuth();
  const isOwner = (session && session.user.id === id) || (user && user.uid === id);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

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
    setIsDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    onDelete(comment.id, isOwner);

    toast({
      variant: "success",
      title: isOwner ? "Deleted:" : "Hidden:",
      description: isOwner
        ? "Comment deleted Successfully!"
        : "Comment hidden successfully",
    });

    setIsDialogOpen(false);
  };

  const dialogMessage = isOwner
    ? {
        title: "Delete Comment",
        body: "Are you sure you want to delete this comment?",
        confirmText: "Delete",
        cancelText: "Cancel",
      }
    : {
        title: "Hide Comment",
        body: "Are you sure you want to hide this comment?",
        confirmText: "Hide",
        cancelText: "Cancel",
      };
      

  return (
    <div className="comment-card flex flex-col">
      <BackgroundGradient>
        <div className="border border-gray-700 rounded-lg p-5 shadow-sm bg-gray-900 break-words">
          <div className="flex items-center mb-2">
            {avatar.url ? (
              <img
                src={avatar.url}
                alt={name}
                className="rounded-full w-auto h-9 mr-2"
              />
            ) : (
              <div className="avatar-placeholder">{name[0]}</div>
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
            {(session || user) && (
              <>
                <button
                  onClick={handleReplyClick}
                  className="text-blue-400 hover:text-blue-500 cursor-pointer"
                >
                  {showReplyForm ? "Cancel" : "Reply"}
                </button>
                <button
                  onClick={handleDelete}
                  className="text-red-400 hover:text-red-500 cursor-pointer"
                >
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
              onCommentAdded={onCommentAdded}
              onFormClose={handleFormClose}
            />
          )}
          {children && <div className="ml-5 pl-5 mt-5">{children}</div>}
          <ConfirmDialog
            isOpen={isDialogOpen}
            onClose={() => setIsDialogOpen(false)}
            onConfirm={handleDeleteConfirm}
            message={dialogMessage}
          />
        </div>
      </BackgroundGradient>
    </div>
  );
}

export default Comment;
