// app/posts/page.jsx
import Link from "next/link";
import { Suspense } from "react";
import { getPosts } from '../components/graphqlRequest';
import Loading from '../components/Loading';

async function fetchPosts() {
  const { data } = await getPosts();
  return data.posts.nodes;
}

export default function Posts() {
  return (
    <Suspense fallback={<Loading />}>
      <PostsContent />
    </Suspense>
  );
}

async function PostsContent() {
  const posts = await fetchPosts();

  if (!posts.length) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div>No posts available!</div>
      </div>
    );
  }

  return (
    <div className="grid gap-5 mt-5 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
      {posts.map((post) => (
        <div key={post.uri} className="border border-[#30363d] rounded-md pb-2 overflow-hidden shadow-md transition-transform duration-300 bg-gray-900 hover:scale-105">
          <Link href={`post${post.uri}`} className="no-underline text-[#E6EDF3]">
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
              <h3 className="text-xl font-bold ">{post.title}</h3>
            </div>
            <div
              className="px-4"
              dangerouslySetInnerHTML={{
                __html: post.content.slice(0, 200) + "...",
              }}
            />
          </Link>
        </div>
      ))}
    </div>
  );
}