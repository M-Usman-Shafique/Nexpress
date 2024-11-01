// app/posts/page.jsx (ISR)
import { getPosts } from '@/app/utils/graphqlRequest';
import PostsContent from '@/app/posts/PostsContent';
import { getLikeCount } from "@/services/likesService";

async function fetchInitialPosts() {
  const { posts } = await getPosts();
  const postNodes = posts.nodes;

    // Fetch likes count for each post
    const postsWithLikes = await Promise.all(postNodes.map(async (post) => {
      const likeCount = await getLikeCount(post.id);
      return { ...post, likeCount };
    }));

  return postsWithLikes;
}

export const revalidate = 60;

export default async function PostsPage() {
  const posts = await fetchInitialPosts();

  return (
    <div>
      <PostsContent initialPosts={posts} />
    </div>
  );
}
