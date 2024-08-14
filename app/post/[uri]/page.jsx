// app/post/[uri]/page.jsx
"use client";
import { useEffect, useState, useRef } from "react";
import CommentForm from "@/app/components/CommentForm";
import CommentList from "@/app/components/CommentList";
import { useSession } from "next-auth/react";
import { useAuth } from "@/app/outh/AuthProvider";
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

export default function Post({ params }) {
  const postUri = params.uri;
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const { data: session, status: sessionStatus } = useSession();
  const { user, loading: userLoading } = useAuth();
  const userId = session?.user?.id || user?.uid;
  const [liked, setLiked] = useState(false);
  const commentFormRef = useRef(null);
  const [likeCount, setLikeCount] = useState(0);
  const [commentCount, setCommentCountState] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const fetchPostAndComments = async () => {
      try {
        const { post, allPosts } =
          await getPostWithCommentsAndAllPosts(postUri);
        setPost(post);
        setComments(post.comments.nodes);
        setAllPosts(allPosts.filter((p) => p.uri !== post.uri));

        if (userId) {
          const likedPosts = await getLikeState(userId);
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
  }, [postUri, userId]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [postUri]);

  useEffect(() => {
    if (sessionStatus === "authenticated") {
      const fetchLikeState = async () => {
        if (userId && post) {
          const likedPosts = await getLikeState(userId);
          setLiked(likedPosts.includes(post.id));
        }
      };
      fetchLikeState();
    } else if (sessionStatus === "unauthenticated" || userLoading) {
      setLiked(false);
    }
  }, [sessionStatus, userId, post]);
  

  const handleLike = async () => {
    if (!userId) {
      toast({
        variant: "destructive",
        title: "Oops!",
        description: "Sign in first to like a post.",
      });
    } else {
      const newLikedState = !liked;
      setLiked(newLikedState);

      const url = `${FIREBASE_URL}/likedPosts/${userId}/${post.id}.json`;
      const postLikesUrl = `${FIREBASE_URL}/postLikes/${post.id}/${userId}.json`;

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
      const { post: updatedPost } =
        await getPostWithCommentsAndAllPosts(postUri);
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
    if (!userId) {
      toast({
        variant: "destructive",
        title: "Oops!",
        description: "Sign in first to comment on a post.",
      });
    } else {
      commentFormRef.current.focusTextarea();
    }
  };

  if (sessionStatus === "loading" || userLoading) {
    return <PostSkeleton />;
  }

  if (!post) {
    return <PostSkeleton />;
  }

  return (
    <main>
      <div className="container mx-auto max-w-[90%] p-5 lg:max-w-[70%]">
        <div className="mb-5">
          <BackgroundGradient>
            <div className="overflow-hidden rounded-lg rounded-b-none border border-[#30363d] bg-gray-900 px-5 pb-3 pt-5 shadow-md">
              {post.featuredImage && post.featuredImage.node && (
                <div className="aspect-w-16 aspect-h-9 relative">
                  <img
                    src={post.featuredImage.node.sourceUrl}
                    alt={post.featuredImage.node.altText}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <h1 className="mt-4 text-3xl font-bold">{post.title}</h1>
              <div className="mb-7 mt-2 text-base text-gray-400">
                {format(new Date(post.date), "MMM d, yyyy")} — by{" "}
                {post.author.node.name} in{" "}
                {post.categories.nodes
                  .map((category) => category.name)
                  .join(", ")}
              </div>
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
              <div className="flex justify-end gap-3 pt-2">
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
                className="flex flex-1 items-center justify-center border border-b border-gray-800 bg-gray-900 p-4 text-xl font-bold hover:bg-gray-800 sm:rounded-bl-md sm:border-r sm:border-gray-800"
              >
                {liked ? (
                  <FaThumbsUp className="text-blue-500" />
                ) : (
                  <FaRegThumbsUp className="text-gray-400" />
                )}
              </button>
              <button
                onClick={handleComment}
                className="flex flex-1 items-center justify-center rounded-b-md bg-gray-900 p-4 text-xl font-bold hover:bg-gray-800 sm:rounded-br-md md:rounded-b-none"
              >
                <FaRegComment className="text-gray-400" />
              </button>
            </div>
          </BackgroundGradient>
        </div>
        {(session || user) && (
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
