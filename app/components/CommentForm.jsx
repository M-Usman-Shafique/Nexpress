// app/components/CommentForm.js
"use client";
import { useState, useEffect, forwardRef, useImperativeHandle, useRef } from "react";
import graphqlRequest from "./graphqlRequest";
import { decodeBase64Id } from "./utils/decodeUtils";
import { useSession } from "next-auth/react";

export const CommentForm = forwardRef(({ postUri, parentId = null, onCommentAdded, onFormClose }, ref) => {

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

    const mutation = {
      query: `
        mutation createComment(
          $author: String!,
          $authorEmail: String!,
          $clientMutationId: String!,
          $commentOn: Int!,
          $content: String!,
          $parent: ID
        ) {
          createComment(
            input: {
              author: $author,
              authorEmail: $authorEmail,
              clientMutationId: $clientMutationId,
              content: $content,
              commentOn: $commentOn,
              parent: $parent
            }
          ) {
            success
            comment {
              content
              approved
            }
          }
        }
      `,
      variables: {
        author: session.user.name,
        authorEmail: session.user.email,
        clientMutationId: "uniqueId",
        commentOn: postId,
        content: comment.replace(/\n/g, "\\n"),
        parent: parentId,
      },
    };

    try {
      const response = await graphqlRequest(mutation);

      if (response.errors) {
        console.error("GraphQL Errors:", response.errors);
        setError("Failed to create comment. Please try again!");
        // return;   // Prompt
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
      {
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      }
    </form>
  );
})