// app/posts/page.jsx (ISR)
import { getPosts } from '@/app/utils/graphqlRequest';
import { getLikeCount, getCommentCount } from "@/services/commentsService";
import PostsContent from '@/app/posts/PostsContent';

async function fetchInitialPosts() {
  const { posts } = await getPosts();
  const postNodes = posts.nodes;

  // Fetch like and comment counts for each post
  const postsWithCounts = await Promise.all(postNodes.map(async (post) => {
    const likeCount = await getLikeCount(post.id);
    const commentCount = await getCommentCount(post.id);
    return { ...post, likeCount, commentCount };
  }));

  return postsWithCounts;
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
