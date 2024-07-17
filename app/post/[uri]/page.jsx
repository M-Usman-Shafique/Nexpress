// app/post/[uri]/page.jsx
"use client"
import { useEffect, useState, useRef } from "react";
import CommentForm from "@/app/components/CommentForm";
import CommentList from "@/app/components/CommentList";
import { useSession } from "next-auth/react";
import { getPostWithComments } from "./fetch";

export default function Post({ params }) {
  const postUri = params.uri;
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [pageInfo, setPageInfo] = useState({});
  const [loading, setLoading] = useState(false);
  const commentFormRef = useRef(null);
  const { data: session } = useSession();
  const pollInterval = 10000; // 10 seconds

  useEffect(() => {
    const fetchPostAndComments = async () => {
      try {
        const fetchedPost = await getPostWithComments(postUri);
        setPost(fetchedPost);
        setComments(fetchedPost.comments.nodes);
        setPageInfo(fetchedPost.comments.pageInfo);
      } catch (error) {
        console.error("Error fetching post:", error);
      }
    };

    fetchPostAndComments();

    const intervalId = setInterval(fetchPostAndComments, pollInterval);

    return () => clearInterval(intervalId); // Cleanup on unmount
  }, [postUri]);

  const loadMoreComments = async () => {
    if (loading || !pageInfo.hasNextPage) return;

    setLoading(true);

    try {
      const fetchedPost = await getPostWithComments(
        postUri,
        pageInfo.endCursor
      );
      setComments((prevComments) => [
        ...prevComments,
        ...fetchedPost.comments.nodes,
      ]);
      setPageInfo(fetchedPost.comments.pageInfo);
    } catch (error) {
      console.error("Error fetching more comments:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!post) {
    return (
      <div className="h-full">
        <div className="lds-spinner">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    );
  }

  const handleLike = () => {
    if (!session) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      // Handle like functionality
    }
  };

  const handleComment = () => {
    if (!session) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      commentFormRef.current.focusTextarea();
    }
  };

  return (
    <main>
      <nav></nav>
      <div className="post-details">
        <div className="card">
          {post.featuredImage && post.featuredImage.node && (
            <img
              src={post.featuredImage.node.sourceUrl}
              alt={post.featuredImage.node.altText}
            />
          )}
          <h1>{post.title}</h1>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
        <div className="comment-btn">
          <button onClick={handleLike}>Like</button>
          <button onClick={handleComment}>Comment</button>
        </div>
        {session ? (
          <CommentForm
            postUri={post.id}
            ref={commentFormRef}
            onCommentAdded={() => {
              // Re-fetch comments after adding a new comment
              getPostWithComments(postUri).then((fetchedPost) => {
                setComments(fetchedPost.comments.nodes);
                setPageInfo(fetchedPost.comments.pageInfo);
              });
            }}
          />
        ) : null}
        <CommentList
          comments={comments}
          postId={post.id}
          onCommentAdded={() => {
            // Re-fetch comments after adding a new comment
            getPostWithComments(postUri).then((fetchedPost) => {
              setComments(fetchedPost.comments.nodes);
              setPageInfo(fetchedPost.comments.pageInfo);
            });
          }}
        />
        <div className="loadMore">
          {pageInfo.hasNextPage && (
            <button onClick={loadMoreComments} disabled={loading}>
              {loading ? "Loading..." : "Show More"}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}