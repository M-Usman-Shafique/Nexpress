"use client";
import { useEffect, useState, useRef } from "react";
import CommentForm from "@/app/components/CommentForm";
import CommentList from "@/app/components/CommentList";
import { useSession } from "next-auth/react";
import { getPostWithCommentsAndAllPosts } from "@/app/utils/graphqlRequest";
import Loading from "@/app/Loading/page";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faComment, faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { format } from "date-fns";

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
      } else {
        await fetch(url, {
          method: "DELETE",
        });
        await fetch(postLikesUrl, {
          method: "DELETE",
        });
        setLikeCount(likeCount - 1);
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
    } else {
      commentFormRef.current.focusTextarea();
    }
  };

  if (!post) {
    return <PostSkeleton />;
  }

  return (
    <main>
      <div className="max-w-[70%] mx-auto p-5">
        <div className="border border-[#30363d] rounded-lg overflow-hidden shadow-md p-5 mb-5 bg-slate-950">
          {post.featuredImage && post.featuredImage.node && (
            <img
              src={post.featuredImage.node.sourceUrl}
              alt={post.featuredImage.node.altText}
              className="w-full h-auto object-cover"
            />
          )}
          <h1 className="text-3xl font-bold mt-4">{post.title}</h1>
          <div className="mt-2 mb-7 text-gray-400 text-base">
            {format(new Date(post.date), "MMM d, yyyy")} — by{" "}
            {post.author.node.name} in{" "}
            {post.categories.nodes.map((category) => category.name).join(", ")}
          </div>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
        <div className="relative flex justify-between items-center">
          <div className="post-info absolute bottom-7 right-4 text-white px-3 py-1 rounded-md flex items-center space-x-4">
            <div className="flex items-center text-gray-500">
              <FontAwesomeIcon icon={faThumbsUp} className="mr-2" />
              <span>{likeCount}</span>
            </div>
            <div className="flex items-center text-gray-500">
              <FontAwesomeIcon icon={faComment} className="mr-2" />
              <span>{commentCount}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between">
          <button
            onClick={handleLike}
            className={`btn-cmnt sm:px-4 sm:py-3 rounded-full text-base sm:text-lg font-semibold bg-gray-900 ${
              liked ? "text-blue-500" : "text-white"
            }`}
          >
            {liked ? "Liked" : "Like"}{" "}
            <FontAwesomeIcon
              icon={faThumbsUp}
              className={`${
                liked ? "text-blue-500" : "text-white"
              } hover:text-blue-500`}
            />
          </button>
          <button
            onClick={handleComment}
            className="btn-cmnt sm:px-4 sm:py-3 rounded-full text-white text-base sm:text-lg font-semibold bg-gray-900 mt-2 sm:mt-0"
          >
            Comment <FontAwesomeIcon icon={faComment} />
          </button>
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
      <div className="max-w-[70%] mx-auto p-5">
        <h2 className="text-2xl font-bold mb-5">Other Posts</h2>
        <div className="grid gap-5 mt-5 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
          {allPosts.map((post) => (
            <div
              key={post.uri}
              className="border border-[#30363d] rounded-md pb-2 overflow-hidden shadow-md bg-gray-900"
            >
              <Link
                href={`/post/${post.uri}`}
                className="no-underline text-[#E6EDF3]"
              >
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
