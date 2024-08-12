"use client";
import { useState, useEffect } from "react";
import { getPosts } from "@/app/utils/graphqlRequest";
import { getLikeCount, getCommentCount } from "@/services/commentsService";
import { FaListAlt } from "react-icons/fa";
import { IoGrid } from "react-icons/io5";
import { FaComment } from "react-icons/fa";
import { FaThumbsUp } from "react-icons/fa6";
import { format } from "date-fns";
import Link from "next/link";
import Loading from "@/app/components/Loading";
import { BackgroundGradient } from "../components/ui/background-gradient";

async function fetchDynamicPosts() {
  const { posts } = await getPosts();
  const postNodes = posts.nodes;

  // Fetch like and comment counts for each post:
  const postsWithCounts = await Promise.all(
    postNodes.map(async (post) => {
      const likeCount = await getLikeCount(post.id);
      const commentCount = await getCommentCount(post.id); // Fetch comment count from Firebase
      return { ...post, likeCount, commentCount };
    }),
  );

  return postsWithCounts;
}

export default function PostsContent({ posts: initialPosts }) {
  const [posts, setPosts] = useState(initialPosts);
  const [isGrid, setIsGrid] = useState(true);

  useEffect(() => {
    const savedLayout = localStorage.getItem("layout");
    if (savedLayout) {
      setIsGrid(savedLayout === "grid");
    }

    const loadPosts = async () => {
      const postsData = await fetchDynamicPosts();
      setPosts(postsData);
    };

    loadPosts();
  }, []);

  const handleLayoutChange = (layout) => {
    setIsGrid(layout === "grid");
    localStorage.setItem("layout", layout);
  };

  if (!posts) {
    return (
      <div>
        <Loading />
      </div>
    );
  }

  return (
    <div>
      <div className="list-view mb-4 flex justify-center">
        <FaListAlt
          className={`mr-2 cursor-pointer ${
            !isGrid ? "text-gray-300" : "text-gray-500"
          }`}
          onClick={() => handleLayoutChange("list")}
          title="List"
        />
        <IoGrid
          className={`ml-2 cursor-pointer ${
            isGrid ? "text-gray-300" : "text-gray-500"
          }`}
          onClick={() => handleLayoutChange("grid")}
          title="Grid"
        />
      </div>
      {isGrid ? (
        <div className="posts-card container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(290px,1fr))] gap-7">
            {posts.map((post) => (
              <div
                key={post.uri}
                className="card group overflow-hidden rounded-md bg-gray-900 shadow-md"
              >
                <Link
                  href={`/post/${post.uri}`}
                  className="text-[#E6EDF3] no-underline"
                >
                  <div className="post-image relative overflow-hidden">
                    {post.featuredImage && post.featuredImage.node && (
                      <img
                        src={post.featuredImage.node.sourceUrl}
                        alt={post.featuredImage.node.altText}
                        className="h-auto w-full transform object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    )}
                  </div>
                  <div className="px-5">
                    <div className="pt-4">
                      <h3 className="text-lg font-bold">{post.title}</h3>
                    </div>
                    <div className="pb-3 pt-1 text-base text-gray-400">
                      {format(new Date(post.date), "MMM d, yyyy")} — by{" "}
                      {post.author.node.name} in{" "}
                      {post.categories.nodes
                        .map((category) => category.name)
                        .join(", ")}
                    </div>
                    <div
                      className="text-base"
                      dangerouslySetInnerHTML={{
                        __html: post.content.slice(0, 200) + "...",
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-end gap-3 px-4 py-2 text-gray-500">
                    <div className="flex items-center">
                      <FaThumbsUp className="mr-1 text-lg" />
                      <span>{post.likeCount || 0}</span>
                    </div>
                    <div className="flex items-center">
                      <FaComment className="mr-1" />
                      <span>{post.commentCount || 0}</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="list-view container mx-auto px-4 sm:px-6 lg:px-32">
          <div className="mt-5 grid grid-cols-1 gap-3">
            {posts.map((post) => (
              <div
                key={post.uri}
                className="transform transition-transform duration-700 hover:-translate-x-10"
              >
                <BackgroundGradient>
                  <div className="overflow-hidden rounded-md border border-[#30363d] bg-gray-900 shadow-sm">
                    <Link
                      href={`/post/${post.uri}`}
                      className="text-[#E6EDF3] no-underline"
                    >
                      <div className="ml-5 flex flex-col items-center md:flex-row">
                        {post.featuredImage && post.featuredImage.node && (
                          <div className="flex-shrink-0 md:w-1/5">
                            <img
                              src={post.featuredImage.node.sourceUrl}
                              alt={post.featuredImage.node.altText}
                              className="w-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex flex-col justify-between p-4 md:w-4/5">
                          <h3 className="text-xl font-bold">{post.title}</h3>
                          <div className="text-gray-400">
                            {format(new Date(post.date), "MMM d, yyyy")} — by{" "}
                            {post.author.node.name}
                          </div>
                          <div
                            className="mt-2 text-gray-300"
                            dangerouslySetInnerHTML={{
                              __html: post.content.slice(0, 200) + "...",
                            }}
                          />
                          <div className="mt-4 flex items-center justify-start gap-3 text-gray-500">
                            <div className="flex items-center">
                              <FaThumbsUp className="mr-1" />
                              <span>{post.likeCount || 0}</span>
                            </div>
                            <div className="flex items-center">
                              <FaComment className="mr-1" />
                              <span>{post.commentCount || 0}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </BackgroundGradient>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
