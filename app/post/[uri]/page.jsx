"use client";
import { useEffect, useState, useRef } from "react";
import CommentForm from "@/app/components/CommentForm";
import CommentList from "@/app/components/CommentList";
import { useSession } from "next-auth/react";
import { getPostWithCommentsAndAllPosts } from "@/app/utils/graphqlRequest";
import { FaRegComment } from "react-icons/fa";
import { format } from "date-fns";
import { FaComment } from "react-icons/fa";
import { FaThumbsUp } from "react-icons/fa6";
import { FaRegThumbsUp } from "react-icons/fa";
import { useToast } from "@/app/components/ui/use-toast";

import {
  getLikeState,
  getLikeCount,
  getCommentCount,
  setCommentCount,
  incrementCommentCount,
  decrementCommentCount,
} from "@/services/commentsService";
import { FIREBASE_URL } from "@/services/commentsService";
import PostSkeleton from "@/app/components/PostSkeleton";
import { BackgroundGradient } from "@/app/components/ui/background-gradient";
import OtherPosts from "@/app/components/OtherPosts";
import Carousel from "@/app/components/ui/Carousel";

export default function Post({ params }) {
  const postUri = params.uri;
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const { data: session } = useSession();
  const [liked, setLiked] = useState(false);
  const commentFormRef = useRef(null);
  const [likeCount, setLikeCount] = useState(0);
  const [commentCount, setCommentCountState] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const fetchPostAndComments = async () => {
      try {
        const { post, allPosts } = await getPostWithCommentsAndAllPosts(
          postUri
        );
        setPost(post);
        setComments(post.comments.nodes);
        setAllPosts(allPosts.filter((p) => p.uri !== post.uri));

        if (session) {
          const likedPosts = await getLikeState(session.user.id);
          setLiked(likedPosts.includes(post.id));
        }

        const likeCount = await getLikeCount(post.id);
        setLikeCount(likeCount);

        const commentCountFromBackend = post.comments.nodes.length;
        await setCommentCount(post.id, commentCountFromBackend);
        setCommentCountState(commentCountFromBackend);
      } catch (error) {
        console.error("Error fetching post:", error);
      }
    };

    fetchPostAndComments();
  }, [postUri, session]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [postUri]);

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
      const { post: updatedPost } = await getPostWithCommentsAndAllPosts(
        postUri
      );
      setComments(updatedPost.comments.nodes);
      await incrementCommentCount(post.id);
      const updatedCommentCount = await getCommentCount(post.id);
      setCommentCountState(updatedCommentCount);
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  const handleCommentDeleted = async () => {
    await decrementCommentCount(post.id);
    const updatedCommentCount = await getCommentCount(post.id);
    setCommentCountState(updatedCommentCount);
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

  if (!post) {
    return <PostSkeleton />;
  }

  return (
    <main>
      <div className="container max-w-[70%] mx-auto p-5">
        <div className="mb-5">
          <BackgroundGradient>
            <div className="post-container border border-[#30363d] rounded-b-none rounded-lg overflow-hidden shadow-md p-5 bg-gray-900">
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
                {post.categories.nodes
                  .map((category) => category.name)
                  .join(", ")}
              </div>
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
              <div className="flex gap-3 justify-end">
                <div className="flex items-center text-gray-500">
                  <FaThumbsUp className="mr-1" />
                  <span>{likeCount}</span>
                </div>
                <div className="flex items-center text-gray-500">
                  <FaComment className="mr-1" />
                  <span>{commentCount}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row">
              <button
                onClick={handleLike}
                className="btn-like flex flex-1 justify-center items-center p-4 text-xl font-bold bg-gray-900 hover:bg-gray-800 rounded-bl-lg"
              >
                {liked ? (
                  <FaThumbsUp
                    className="text-blue-500"
                  />
                ) : (
                  <FaRegThumbsUp
                    className="text-gray-400"
                  />
                )}
              </button>
              <button
                onClick={handleComment}
                className="btn-cmnt flex flex-1 justify-center items-center p-4 text-xl font-bold bg-gray-900 hover:bg-gray-800 rounded-br-lg"
              >
                <FaRegComment className="text-gray-400" />
              </button>
            </div>
          </BackgroundGradient>
        </div>
        {session && (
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
      <OtherPosts posts={allPosts} />
    </main>
  );
}
