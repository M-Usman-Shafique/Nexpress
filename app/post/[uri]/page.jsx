// app/post/[uri]/page.jsx (SSR with ISR)
import PostContent from './PostContent';
import { getPostWithCommentsAndAllPosts } from '@/app/utils/graphqlRequest';

export default async function Post({ params }) {
  const postUri = params.uri;

  // Fetch data on the server with ISR
  const { post, allPosts } = await getPostWithCommentsAndAllPosts(postUri, { next: { revalidate: 60 } });

  return (
    <PostContent
      post={post}
      allPosts={allPosts.filter((p) => p.uri !== post.uri)}
      postUri={postUri}
    />
  );
}
