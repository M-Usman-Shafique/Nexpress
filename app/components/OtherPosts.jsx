// components/OtherPosts.jsx
import Link from "next/link";
import { format } from "date-fns";

export default function OtherPosts({ posts }) {
  return (
    <div className="container mx-auto p-5 max-w-[90%] lg:max-w-[70%]">
      <h2 className="text-2xl font-bold mb-5">Other Posts</h2>
      <div className="grid gap-5 mt-5 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
        {posts.map((post) => (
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
                <div className="text-gray-400">
                {format(new Date(post.date), "MMM d, yyyy")} — by{" "}
                {post.author.node.name}
              </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
