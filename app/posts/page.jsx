// app/posts/page.jsx
import Link from "next/link";
import { Suspense } from "react";
import Head from "next/head";

async function getPosts() {
  const query = `
  {
    posts {
      nodes {
        title
        content
        uri
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  }
  `;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT}?query=${encodeURIComponent(
      query
    )}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        // ... any other headers you need to include (like authentication tokens)
      },
      cache: "no-store",
    }
  );

  const { data } = await res.json();

  return data.posts.nodes;
}

export default async function Posts() {
  const posts = await getPosts();

  return (
    <Suspense fallback={<LoadingMessage />}>
      <div className="post-list">
        {posts.map((post) => (
          <div key={post.uri} className="post-card">
            <Link href={`post${post.uri}`} className="links">
              <div className="post-image">
                {post.featuredImage && post.featuredImage.node && (
                  <img
                    src={post.featuredImage.node.sourceUrl}
                    alt={post.featuredImage.node.altText}
                  />
                )}
              </div>
              <div className="post-title">
                <h3>{post.title}</h3>
              </div>
              <div
                className="post-excerpt"
                dangerouslySetInnerHTML={{
                  __html: post.content.slice(0, 200) + "...",
                }}
              />
            </Link>
          </div>
        ))}
      </div>
    </Suspense>
  );
}

Posts.getInitialProps = async () => {
  const posts = await getPosts();
  return { posts };
};

const LoadingMessage = () => (
  <Head>
    <title>Loading...</title>
    <meta name="description" content="Loading posts..." />
  </Head>
);
