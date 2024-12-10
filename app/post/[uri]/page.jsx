// app/post/[uri]/page.jsx
"use client";
import { useEffect, useState, useRef } from "react";
import CommentForm from "@/app/components/CommentForm";
import CommentList from "@/app/components/CommentList";
import { useSession } from "next-auth/react";
import { getPostWithCommentsAndAllPosts } from "@/app/utils/graphqlRequest";
import { format } from "date-fns";
import { FaThumbsUp } from "react-icons/fa6";
import { FaRegThumbsUp, FaComment, FaRegComment } from "react-icons/fa";
import { useToast } from "@/app/components/ui/use-toast";
import PostSkeleton from "@/app/components/PostSkeleton";
import { BackgroundGradient } from "@/app/components/ui/background-gradient";
import OtherPosts from "@/app/components/OtherPosts";
import { getLikeState, getLikeCount } from "@/services/likesService";
import { FIREBASE_URL } from "@/services/likesService";
import Image from "next/image";

export default function Post({ params }) {
  const postUri = params.uri;
  const [allPosts, setAllPosts] = useState([]);
  const [post, setPost] = useState(null);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [comments, setComments] = useState([]);
  const { data: session, status: sessionStatus } = useSession();
  const userId = session?.user?.id;
  const commentFormRef = useRef(null);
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
    } else if (sessionStatus === "unauthenticated") {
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
    } catch (error) {
      console.error("Error adding comment:", error);
    }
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

  if (!post) {
    return <PostSkeleton />;
  }

  return (
    <main>
      <div className="mx-auto max-w-full md:p-5 lg:max-w-[70%]">
        <div className="mb-5">
          <BackgroundGradient>
            <div className="overflow-hidden rounded-lg rounded-b-none border border-[#30363d] bg-gray-900 px-5 pb-3 pt-5 shadow-md">
              {post.featuredImage && post.featuredImage.node && (
                <div className="aspect-w-16 aspect-h-9 relative">
                  <Image
                    src={post.featuredImage.node.sourceUrl}
                    alt={post.featuredImage.node.altText}
                    width={200}
                    height={200}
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
                  <span>{comments.length}</span>
                </div>

                {/* <div onClick={handleComment} className="flex items-center text-gray-500 cursor-pointer">
                  <FaComment className="mr-1" />
                  <span>{comments.length}</span>
                </div> */}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row">
              <button
                onClick={handleLike}
                className="flex flex-1 items-center justify-center border-b border-gray-700 bg-gray-900 p-4 text-xl font-bold hover:bg-gray-800 sm:rounded-bl-md sm:border-r sm:border-gray-700"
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
        />
      </div>
      <OtherPosts posts={allPosts} />
    </main>
  );
}
