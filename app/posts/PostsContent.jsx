"use client";
import { useState, useEffect } from "react";
import { getPosts } from "@/app/utils/graphqlRequest";
import { getLikeCount, getCommentCount } from "@/services/commentsService";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faColumns, faComment, faList, faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { format } from "date-fns";
import Link from "next/link";
import Loading from "@/app/components/Loading";

async function fetchDynamicPosts() {
  const { posts } = await getPosts();
  const postNodes = posts.nodes;

  // Fetch like and comment counts for each post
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
    // Retrieve the layout choice from localStorage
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
    localStorage.setItem("layout", layout); // Save the layout choice to localStorage
  };

  if (!posts) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loading />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-center mb-4">
        <FontAwesomeIcon
          icon={faList}
          className={`mr-2 cursor-pointer ${!isGrid ? "text-gray-300" : "text-gray-500"}`}
          onClick={() => handleLayoutChange("list")}
        />
        <FontAwesomeIcon
          icon={faColumns}
          className={`ml-2 cursor-pointer ${isGrid ? "text-gray-300" : "text-gray-500"}`}
          onClick={() => handleLayoutChange("grid")}
        />
      </div>
      {isGrid ? (
        <div className="container posts-card mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid gap-5 mt-5 grid-cols-[repeat(auto-fit,minmax(290px,1fr))]">
            {posts.map((post) => (
              <div
                key={post.uri}
                className="border border-[#30363d] rounded-md overflow-hidden shadow-md transition-transform duration-300 bg-gray-900 hover:scale-105"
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
                  <div className="px-4 pt-3">
                    <h3 className="text-lg font-bold">{post.title}</h3>
                  </div>
                  <div className="px-4 pb-3 pt-1 text-gray-400 text-base">
                    {format(new Date(post.date), "MMM d, yyyy")} — by{" "}
                    {post.author.node.name} in{" "}
                    {post.categories.nodes.map((category) => category.name).join(", ")}
                  </div>
                  <div
                    className="px-4 text-base"
                    dangerouslySetInnerHTML={{ __html: post.content.slice(0, 200) + "..." }}
                  />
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
        <div className="container mx-auto sm:px-6 lg:pl-32 lg:pr-32">
          <div className="grid gap-3 mt-5 grid-cols-1">
            {posts.map((post) => (
              <div
                key={post.uri}
                className="card border border-[#30363d] rounded-md pb-2 overflow-hidden shadow-md transition-transform duration-250 bg-gray-900 hover:-translate-x-7"
              >
                <Link href={`/post/${post.uri}`} className="no-underline text-[#E6EDF3]">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/5 flex">
                      {post.featuredImage && post.featuredImage.node && (
                        <img
                          src={post.featuredImage.node.sourceUrl}
                          alt={post.featuredImage.node.altText}
                          className="w-full object-contain scale-150 pl-6"
                        />
                      )}
                    </div>
                    <div className="md:w-4/5 pl-16 flex flex-col justify-between">
                      <div className="px-4 pt-4">
                        <h3 className="text-xl font-bold">{post.title}</h3>
                      </div>
                      <div className="px-4 text-gray-400">
                        {format(new Date(post.date), "MMM d, yyyy")} — by{" "}
                        {post.author.node.name} in{" "}
                        {post.categories.nodes.map((category) => category.name).join(", ")}
                      </div>
                      <div
                        className="px-4 pt-3 flex-grow"
                        dangerouslySetInnerHTML={{ __html: post.content.slice(0, 200) + "..." }}
                      />
                      <div className="flex justify-start gap-3 items-center text-gray-500 px-4 py-2">
                        <div className="flex items-center">
                          <FontAwesomeIcon icon={faThumbsUp} className="mr-1" />
                          <span>{post.likeCount || 0}</span>
                        </div>
                        <div className="flex items-center">
                          <FontAwesomeIcon icon={faComment} className="mr-1" />
                          <span>{post.commentCount || 0}</span> {/* Display comment count */}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
