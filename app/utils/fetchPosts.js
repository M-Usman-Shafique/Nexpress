// app/utils/fetchPosts.js
import { getPosts } from '@/app/utils/graphqlRequest';
import { getLikeCount, getCommentCount } from "@/services/commentsService";

export async function fetchPosts() {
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