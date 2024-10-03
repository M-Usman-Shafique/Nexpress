// app/posts/page.jsx (ISR)
import { getPosts } from '@/app/utils/graphqlRequest';
import PostsContent from '@/app/posts/PostsContent';

async function fetchInitialPosts() {
  const { posts } = await getPosts();
  const postNodes = posts.nodes;

  return postNodes;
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
