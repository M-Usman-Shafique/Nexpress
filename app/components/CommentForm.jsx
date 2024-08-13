// app/components/CommentForm.js
"use client"
import {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import { createCommentMutation } from "@/app/utils/graphqlRequest";
import { decodeBase64Id } from "@/app/utils/decodeUtils";
import { useSession } from "next-auth/react";
import { useAuth } from "@/app/outh/AuthProvider";
import { BiLoaderCircle } from "react-icons/bi";
import { FaPaperPlane } from "react-icons/fa6";
import { useToast } from "@/app/components/ui/use-toast"


const CommentForm = forwardRef(
  ({ postUri, parentId = null, onCommentAdded, onFormClose }, ref) => {
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);
    const textareaRef = useRef(null);
    const { data: session } = useSession();
    const { user } = useAuth();
    const name = session?.user?.name || user?.displayName;
    const email = session?.user?.email || user?.email;
    const { toast } = useToast()

    useEffect(() => {
      if (error || message) {
        const timer = setTimeout(() => {
          setError(null);
          setMessage(null);
        }, 3000);
        return () => clearTimeout(timer);
      }
    }, [error, message]);

    useImperativeHandle(ref, () => ({
      focusTextarea() {
        if (textareaRef.current) {
          textareaRef.current.focus();
        }
      },
    }));

    const handleSubmit = async (e) => {
      e.preventDefault();

      if (loading) return;
      setLoading(true);

      const postId = decodeBase64Id(postUri);

      if (!postId) {
        setError("Invalid post ID.");
        toast({
          variant: "destructive",
          title: "Something went wrong!",
          description: "Invalid post ID.",
        })
        setLoading(false);
        return;
      }

      // if (!name || !email) {
      //   setError("User information is missing.");
      //   toast({
      //     variant: "destructive",
      //     title: "Something went wrong!",
      //     description: "User information is missing.",
      //   });
      //   setLoading(false);
      //   return;
      // }

      try {
        const response = await createCommentMutation(
          name,
          email,
          postId,
          comment,
          parentId
        );

        if (response.errors) {
          console.error("GraphQL Errors:", response.errors);
          setError("Failed to create comment. Please try again!");
          toast({
            variant: "destructive",
            title: "Something went wrong!",
            description: "Failed to create comment. Please try again!",
          })
        } else if (
          response.data &&
          response.data.createComment &&
          response.data.createComment.success
        ) {
          setComment("");
          setMessage("Submission Successful!");
          toast({
            variant: "success",
            title: "Congrats!",
            description: "Submission Successful!",
          })
          setError(null);
          if (onCommentAdded) {
            onCommentAdded();
          }
          if (onFormClose) {
            onFormClose();
          }
        } else {
          console.error("Failed to create comment:", response);
          setError("Failed to create comment. Please try again!");
          toast({
            variant: "destructive",
            title: "Something went wrong!",
            description: "Failed to create comment. Please try again!",
          })
        }
      } catch (error) {
        console.error("Error creating comment:", error);
        setError("Error creating comment. Please try again!");
        toast({
          variant: "destructive",
          title: "Something went wrong!",
          description: "Error creating comment. Please try again!",
        })
      } finally {
        setLoading(false);
      }
    };

    return (
      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-full h-auto"
      >
        <div className="relative w-full">
          <input
            ref={textareaRef}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment..."
            required
            disabled={loading}
            className="w-full h-20 p-6 border border-gray-700 bg-gray-900 rounded-full text-white text-xl resize-none outline-none focus:border-blue-400"
          />
         <button
          type="submit"
          disabled={loading}
          className="btn-send absolute top-10 right-6 transform -translate-y-1/2 h-11 w-11 flex text-center items-center justify-center rounded-full bg-none text-slate-400 text-xl transition duration-300 ease-in-out font-bold hover:text-slate-300"
        >
          {loading ? (
            <BiLoaderCircle className="animate-spin" />
          ) : (
            <FaPaperPlane />
          )}
        </button>
        </div>
      </form>
    );
  }
);

CommentForm.displayName = "CommentForm";
export default CommentForm;