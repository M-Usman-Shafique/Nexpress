// app/components/CommentForm.js
import {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import { createCommentMutation } from "./graphqlRequest";
import { decodeBase64Id } from "./utils/decodeUtils";
import { useSession } from "next-auth/react";

const CommentForm = forwardRef(
  ({ postUri, parentId = null, onCommentAdded, onFormClose }, ref) => {
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);
    const textareaRef = useRef(null);
    const { data: session } = useSession();

    useEffect(() => {
      if (error || message) {
        const timer = setTimeout(() => {
          setError(null);
          setMessage(null);
        }, 3000); // 3 seconds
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
        setLoading(false);
        return;
      }

      try {
        const response = await createCommentMutation(
          session.user.name,
          session.user.email,
          postId,
          comment,
          parentId
        );

        if (response.errors) {
          console.error("GraphQL Errors:", response.errors);
          setError("Failed to create comment. Please try again!");
        } else if (
          response.data &&
          response.data.createComment &&
          response.data.createComment.success
        ) {
          setComment("");
          setMessage("Submission Successful!");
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
        }
      } catch (error) {
        console.error("Error creating comment:", error);
        setError("Error creating comment. Please try again!");
      } finally {
        setLoading(false);
      }
    };

    return (
      <form onSubmit={handleSubmit} className="comment-form">
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
        <textarea
          ref={textareaRef}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write a comment..."
          required
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    );
  }
);

export default CommentForm;