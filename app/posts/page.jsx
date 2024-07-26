// app/posts/page.jsx (SSR)
import { getPosts } from '@/app/utils/graphqlRequest';
import { getLikeCount, getCommentCount } from "@/services/commentsService";
import PostsContent from '@/app/posts/PostsContent';

async function fetchInitialPosts() {
  const { data } = await getPosts();
  const posts = data.posts.nodes;

  // Fetch like and comment counts for each post
  const postsWithCounts = await Promise.all(posts.map(async (post) => {
    const likeCount = await getLikeCount(post.id);
    const commentCount = await getCommentCount(post.id);
    return { ...post, likeCount, commentCount };
  }));

  return postsWithCounts;
}

export default async function PostsPage() {
  const posts = await fetchInitialPosts();

  return (
    <div>
      <PostsContent posts={posts} />
    </div>
  );
}
