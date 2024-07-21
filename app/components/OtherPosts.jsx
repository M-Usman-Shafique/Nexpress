// app/components/OtherPosts.jsx

import Link from "next/link";
import { Suspense } from "react";
import { getPosts } from './graphqlRequest';
import Loading from './Loading';

async function fetchOtherPosts(excludeUri) {
  const { data } = await getPosts();
  return data.posts.nodes.filter(post => post.uri !== excludeUri);
}

export default async function OtherPosts({ excludeUri }) {
  const posts = await fetchOtherPosts(excludeUri);

  if (!posts.length) {
    return null;
  }

  return (
    <div className="mt-10">
      <h2 className="text-xl mb-5">Other Posts</h2>
      <div className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
        {posts.map((post) => (
          <div key={post.uri} className="border border-[#30363d] rounded-md overflow-hidden shadow-md bg-gray-900">
            <Link href={`post${post.uri}`} className="no-underline text-[#E6EDF3]">
              {post.featuredImage && post.featuredImage.node && (
                <img
                  src={post.featuredImage.node.sourceUrl}
                  alt={post.featuredImage.node.altText}
                  className="w-full h-auto object-cover"
                />
              )}
              <div className="px-4 py-3">
                <h3 className="text-xl font-bold">{post.title}</h3>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}