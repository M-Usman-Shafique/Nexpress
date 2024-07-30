"use client";
import { useState, useEffect } from "react";
import { getPosts } from "@/app/utils/graphqlRequest";
import { getLikeCount, getCommentCount } from "@/services/commentsService";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faColumns,
  faComment,
  faList,
  faThumbsUp,
} from "@fortawesome/free-solid-svg-icons";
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
    })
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
      <div className="flex justify-center items-center min-h-screen">
        <Loading />
      </div>
    );
  }

  return (
    <div className="">
      <div className="list-view flex justify-center mb-4">
        <FontAwesomeIcon
          icon={faList}
          className={`mr-2 cursor-pointer ${
            !isGrid ? "text-gray-300" : "text-gray-500"
          }`}
          onClick={() => handleLayoutChange("list")}
          title="List"
        />
        <FontAwesomeIcon
          icon={faColumns}
          className={`ml-2 cursor-pointer ${
            isGrid ? "text-gray-300" : "text-gray-500"
          }`}
          onClick={() => handleLayoutChange("grid")}
          title="Grid"
        />
      </div>
      {isGrid ? (
        <div className="container posts-card mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid gap-7 mt-5 grid-cols-[repeat(auto-fit,minmax(290px,1fr))]">
            {posts.map((post) => (
                  <div
                    key={post.uri}
                    className="card rounded-md overflow-hidden shadow-md bg-gray-900 group"
                  >
                    <Link
                      href={`/post/${post.uri}`}
                      className="no-underline text-[#E6EDF3]"
                    >
                      <div className="post-image relative overflow-hidden">
                        {post.featuredImage && post.featuredImage.node && (
                          <img
                            src={post.featuredImage.node.sourceUrl}
                            alt={post.featuredImage.node.altText}
                            className="w-full h-auto object-cover transition-transform duration-500 transform group-hover:scale-110"
                          />
                        )}
                      </div>
                      <div className="px-5">
                        <div className="pt-4">
                          <h3 className="text-lg font-bold">{post.title}</h3>
                        </div>
                        <div className="pb-3 pt-1 text-gray-400 text-base">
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
                      <div className="flex justify-end gap-2 items-center text-gray-500 px-4 py-2">
                        <div className="flex items-center">
                          <FontAwesomeIcon icon={faThumbsUp} className="mr-1" />
                          <span>{post.likeCount || 0}</span>
                        </div>
                        <div className="flex items-center">
                          <FontAwesomeIcon icon={faComment} className="mr-1" />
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
          <div className="grid gap-3 mt-5 grid-cols-1">
            {posts.map((post) => (
              <div
                key={post.uri}
                className="hover:-translate-x-10 duration-700 transform transition-transform"
              >
                <BackgroundGradient>
                  <div className="border border-[#30363d] rounded-md overflow-hidden shadow-sm bg-gray-900">
                    <Link
                      href={`/post/${post.uri}`}
                      className="no-underline text-[#E6EDF3]"
                    >
                      <div className="flex flex-col md:flex-row items-center ml-5">
                        {post.featuredImage && post.featuredImage.node && (
                          <div className="md:w-1/5 flex-shrink-0">
                            <img
                              src={post.featuredImage.node.sourceUrl}
                              alt={post.featuredImage.node.altText}
                              className="w-full object-cover"
                            />
                          </div>
                        )}
                        <div className="md:w-4/5 p-4 flex flex-col justify-between">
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
                          <div className="flex justify-start gap-3 items-center text-gray-500 mt-4">
                            <div className="flex items-center">
                              <FontAwesomeIcon
                                icon={faThumbsUp}
                                className="mr-1"
                              />
                              <span>{post.likeCount || 0}</span>
                            </div>
                            <div className="flex items-center">
                              <FontAwesomeIcon
                                icon={faComment}
                                className="mr-1"
                              />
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
