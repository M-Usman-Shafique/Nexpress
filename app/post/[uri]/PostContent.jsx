// app/post/[uri]/PostContent.jsx
"use client";
import { useEffect, useState, useRef } from "react";
import CommentForm from "@/app/components/CommentForm";
import CommentList from "@/app/components/CommentList";
import { useSession } from "next-auth/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faComment, faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { format } from "date-fns";
import { useToast } from "@/app/components/ui/use-toast";
import { getPostWithCommentsAndAllPosts } from "@/app/utils/graphqlRequest";

import {
  getLikeState,
  getLikeCount,
  getCommentCount,
} from "@/services/commentsService";
import { FIREBASE_URL } from "@/services/commentsService";
import Link from "next/link";
import Loading from "@/app/components/Loading";

export default function PostContent({ post, allPosts, postUri }) {
  const [comments, setComments] = useState(post.comments.nodes);
  const { data: session, status } = useSession(); // Include status
  const [liked, setLiked] = useState(false);
  const commentFormRef = useRef(null);
  const [likeCount, setLikeCount] = useState(0);
  const [commentCount, setCommentCountState] = useState(comments.length);
  const { toast } = useToast();
  const [loading, setLoading] = useState(true); // Loading state

  useEffect(() => {
    const fetchLikeData = async () => {
      if (session) {
        const likedPosts = await getLikeState(session.user.id);
        setLiked(likedPosts.includes(post.id));
      }

      const likeCount = await getLikeCount(post.id);
      setLikeCount(likeCount);
    };

    fetchLikeData();
    setLoading(false); // Set loading to false after data is fetched
  }, [session, post.id]);

  const handleLike = async () => {
    if (!session) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      toast({
        variant: "destructive",
        title: "Oops!",
        description: "Sign in first to like a post.",
      });
    } else {
      const newLikedState = !liked;
      setLiked(newLikedState);

      const url = `${FIREBASE_URL}/likedPosts/${session.user.id}/${post.id}.json`;
      const postLikesUrl = `${FIREBASE_URL}/postLikes/${post.id}/${session.user.id}.json`;

      if (newLikedState) {
        await fetch(url, {
          method: "PUT",
          body: JSON.stringify(true),
        });
        await fetch(postLikesUrl, {
          method: "PUT",
          body: JSON.stringify(true),
        });
        setLikeCount(likeCount + 1);

        toast({
          variant: "success",
          title: "Like:",
          description: "You just liked a post.",
        });
      } else {
        await fetch(url, {
          method: "DELETE",
        });
        await fetch(postLikesUrl, {
          method: "DELETE",
        });
        setLikeCount(likeCount - 1);

        toast({
          variant: "success",
          title: "Unlike:",
          description: "You just unliked a post.",
        });
      }
    }
  };

  const handleCommentAdded = async () => {
    try {
      const { post: updatedPost } = await getPostWithCommentsAndAllPosts(postUri, { next: { revalidate: 60 } });
      setComments(updatedPost.comments.nodes);
      
      // Fetch the updated comment count
      const updatedCommentCount = await getCommentCount(post.id);
      setCommentCountState(updatedCommentCount);
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  const handleCommentDeleted = async () => {
    try {
      const { post: updatedPost } = await getPostWithCommentsAndAllPosts(postUri, { next: { revalidate: 60 } });
      setComments(updatedPost.comments.nodes);
      
      // Fetch the updated comment count
      const updatedCommentCount = await getCommentCount(post.id);
      setCommentCountState(updatedCommentCount);
    } catch (error) {
      console.error("Error deleting comment:", error);
    }
  };

  const handleComment = () => {
    if (!session) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      toast({
        variant: "destructive",
        title: "Oops!",
        description: "Sign in first to comment on a post.",
      });
    } else {
      commentFormRef.current.focusTextarea();
    }
  };

  return (
    <main>
      <div className="max-w-[70%] mx-auto p-5">
        <div className="border border-[#30363d] rounded-b-none rounded-lg overflow-hidden shadow-md p-5 bg-slate-950">
          {post.featuredImage && post.featuredImage.node && (
            <div className="relative aspect-w-16 aspect-h-9">
              <img
                src={post.featuredImage.node.sourceUrl}
                alt={post.featuredImage.node.altText}
                loading="lazy"
                className="object-cover w-full h-full"
              />
            </div>
          )}
          <h1 className="text-3xl font-bold mt-4">{post.title}</h1>
          <div className="mt-2 mb-7 text-gray-400 text-base">
            {format(new Date(post.date), "MMM d, yyyy")} — by{" "}
            {post.author.node.name} in{" "}
            {post.categories.nodes.map((category) => category.name).join(", ")}
          </div>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
          <div className="flex gap-3 justify-end">
            <div className="flex items-center text-gray-500">
              <FontAwesomeIcon icon={faThumbsUp} className="mr-1" />
              <span>{likeCount}</span>
            </div>
            <div className="flex items-center text-gray-500">
              <FontAwesomeIcon icon={faComment} className="mr-1" />
              <span>{commentCount}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row">
          <button
            onClick={handleLike}
            className="btn-like rounded-bl-lg sm:px-4 sm:py-3 text-2xl font-semibold bg-slate-950 flex-1 hover:bg-slate-900"
          >
            <FontAwesomeIcon
              icon={faThumbsUp}
              className={`${liked ? "text-blue-500" : "text-gray-400"}`}
            />
          </button>
          <button
            onClick={handleComment}
            className="btn-cmnt rounded-br-lg flex-1 sm:px-4 sm:py-3 text-white text-2xl font-semibold bg-slate-950 hover:bg-slate-900 mt-2 sm:mt-0"
          >
            <FontAwesomeIcon icon={faComment} className="text-gray-400" />
          </button>
        </div>
        {status === "loading" ? (
          <div className="text-center my-4">
            <Loading />
          </div>
        ) : status === "authenticated" && (
          <CommentForm
            postUri={post.id}
            ref={commentFormRef}
            onCommentAdded={handleCommentAdded}
          />
        )}
        <CommentList
          comments={comments}
          postId={post.id}
          onCommentAdded={handleCommentAdded}
          onCommentDeleted={handleCommentDeleted}
        />
      </div>
      <div className="max-w-[70%] mx-auto p-5">
        <h2 className="text-2xl font-bold mb-5">Other Posts</h2>
        <div className="grid gap-5 mt-5 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
          {allPosts.map((post) => (
            <div
              key={post.uri}
              className="border border-[#30363d] rounded-md pb-2 overflow-hidden shadow-md bg-gray-900"
            >
              <Link href={`/post/${post.uri}`} className="no-underline text-[#E6EDF3]">
                <div className="post-image">
                  {post.featuredImage && post.featuredImage.node && (
                    <img
                      src={post.featuredImage.node.sourceUrl}
                      alt={post.featuredImage.node.altText}
                      className="w-full h-auto object-cover"
                    />
                  )}
                </div>
                <div className="px-4 py-3">
                  <h3 className="text-xl font-bold">{post.title}</h3>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}