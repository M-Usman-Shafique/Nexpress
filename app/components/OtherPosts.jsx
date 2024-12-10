// components/OtherPosts.jsx
import Link from "next/link";
import { format } from "date-fns";
import Image from "next/image";

export default function OtherPosts({ posts }) {
  return (
    <div className="mx-auto max-w-[90%] p-5 lg:max-w-[70%]">
      <h2 className="mb-5 text-2xl font-bold">Other Posts</h2>
      <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
        {posts.map((post) => (
          <div
            key={post.uri}
            className="overflow-hidden rounded-md border border-[#30363d] bg-gray-900 pb-2 shadow-md"
          >
            <Link
              href={`/post/${post.uri}`}
              className="text-[#E6EDF3] no-underline"
            >
              <div className="post-image">
                {post.featuredImage && post.featuredImage.node && (
                  <Image
                    src={post.featuredImage.node.sourceUrl}
                    alt={post.featuredImage.node.altText}
                    width={200}
                    height={200}
                    className="h-auto w-full object-cover"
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
