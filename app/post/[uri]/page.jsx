// // app/post/[uri]/page.jsx
// "use client";
// import { useEffect, useState, useRef } from "react";
// import CommentForm from "@/app/components/CommentForm";
// import CommentList from "@/app/components/CommentList";
// import { useSession } from "next-auth/react";
// import { setLikeState, getLikeState } from "@/services/commentsService";
// import { getPostWithCommentsAndAllPosts } from "@/app/utils/graphqlRequest";
// import Loading from "@/app/components/Loading";
// import Link from "next/link";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faComment, faThumbsUp } from "@fortawesome/free-solid-svg-icons";

// export default function Post({ params }) {
//   const postUri = params.uri;
//   const [post, setPost] = useState(null);
//   const [comments, setComments] = useState([]);
//   const [allPosts, setAllPosts] = useState([]);
//   const [pageInfo, setPageInfo] = useState({});
//   const [loading, setLoading] = useState(false);
//   const commentFormRef = useRef(null);
//   const { data: session } = useSession();
//   const pollInterval = 90000; // 10 seconds
//   const [liked, setLiked] = useState(false);

//   useEffect(() => {
//     const fetchPostAndComments = async () => {
//       try {
//         const { post, allPosts } = await getPostWithCommentsAndAllPosts(
//           postUri
//         );
//         setPost(post);
//         setComments(post.comments.nodes);
//         setPageInfo(post.comments.pageInfo);
//         setAllPosts(allPosts.filter((p) => p.uri !== post.uri));
//       } catch (error) {
//         console.error("Error fetching post:", error);
//       }
//     };

//     fetchPostAndComments();

//     const intervalId = setInterval(fetchPostAndComments, pollInterval);

//     return () => clearInterval(intervalId); // Cleanup on unmount
//   }, [postUri]);

//   // Scroll to top when postUri changes
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [postUri]);

//   const loadMoreComments = async () => {
//     if (loading || !pageInfo.hasNextPage) return;

//     setLoading(true);

//     try {
//       const { post } = await getPostWithCommentsAndAllPosts(
//         postUri,
//         pageInfo.endCursor
//       );
//       setComments((prevComments) => [...prevComments, ...post.comments.nodes]);
//       setPageInfo(post.comments.pageInfo);
//     } catch (error) {
//       console.error("Error fetching more comments:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!post) {
//     return <Loading />;
//   }

//   const handleLike = () => {
//     if (!session) {
//       window.scrollTo({
//         top: 0,
//         behavior: 'smooth',
//       });
//     } else {
//       setLiked(!liked);
//     }
//   };

//   const handleComment = () => {
//     if (!session) {
//       window.scrollTo({
//         top: 0,
//         behavior: "smooth",
//       });
//     } else {
//       commentFormRef.current.focusTextarea();
//     }
//   };

//   return (
//     <main>
//       <div className="max-w-[70%] mx-auto p-5">
//         <div className="border border-[#30363d] rounded-md overflow-hidden shadow-md p-5 mb-5 bg-[#0D1117]">
//           {post.featuredImage && post.featuredImage.node && (
//             <img
//               src={post.featuredImage.node.sourceUrl}
//               alt={post.featuredImage.node.altText}
//               className="w-full h-auto object-cover"
//             />
//           )}
//           <h1 className="text-2xl font-bold my-3">{post.title}</h1>
//           <div dangerouslySetInnerHTML={{ __html: post.content }} />
//         </div>
//         <div className="flex justify-between">
//         <button
//       onClick={handleLike}
//       className={`btn-cmnt px-4 py-3 rounded-full text-xl font-semibold bg-gray-900 ${
//         liked ? 'text-royalblue' : 'text-white'
//       }`}
//     >
//       {liked ? 'Liked' : 'Like'}{' '}
//       <FontAwesomeIcon
//         icon={faThumbsUp}
//         className={`${
//           liked ? 'text-royalblue' : 'text-white'
//         } hover:text-royalblue`}
//       />
//     </button>
//           <button
//             onClick={handleComment}
//             className="btn-cmnt px-4 py-3 rounded-full text-white text-xl font-semibold bg-gray-900"
//           >
//             Comment <FontAwesomeIcon icon={faComment} />
//           </button>
//         </div>
//         {session && (
//           <CommentForm
//             postUri={post.id}
//             ref={commentFormRef}
//             onCommentAdded={() => {
//               getPostWithCommentsAndAllPosts(post.uri).then(({ post }) => {
//                 setComments(post.comments.nodes);
//                 setPageInfo(post.comments.pageInfo);
//               });
//             }}
//           />
//         )}
//         <CommentList
//           comments={comments}
//           postId={post.id}
//           onCommentAdded={() => {
//             getPostWithCommentsAndAllPosts(post.uri).then(({ post }) => {
//               setComments(post.comments.nodes);
//               setPageInfo(post.comments.pageInfo);
//             });
//           }}
//         />
//         <div className="text-center mt-5">
//           {pageInfo.hasNextPage && (
//             <button
//               onClick={loadMoreComments}
//               disabled={loading}
//               className="px-3 py-1 text-lg font-semibold border-none rounded-full bg-slate-300 text-slate-900 cursor-pointer"
//             >
//               {loading ? "Loading..." : "Show More"}
//             </button>
//           )}
//         </div>
//       </div>
//       <div className="max-w-[70%] mx-auto p-5">
//         <h2 className="text-2xl font-bold mb-5">Other Posts</h2>
//         <div className="grid gap-5 mt-5 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
//           {allPosts.map((post) => (
//             <div
//               key={post.uri}
//               className="border border-[#30363d] rounded-md pb-2 overflow-hidden shadow-md bg-gray-900"
//             >
//               <Link
//                 href={`/post/${post.uri}`}
//                 className="no-underline text-[#E6EDF3]"
//               >
//                 <div className="post-image">
//                   {post.featuredImage && post.featuredImage.node && (
//                     <img
//                       src={post.featuredImage.node.sourceUrl}
//                       alt={post.featuredImage.node.altText}
//                       className="w-full h-auto object-cover"
//                     />
//                   )}
//                 </div>
//                 <div className="px-4 py-3">
//                   <h3 className="text-xl font-bold">{post.title}</h3>
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </main>
//   );
// }

"use client";
import { useEffect, useState, useRef } from "react";
import CommentForm from "@/app/components/CommentForm";
import CommentList from "@/app/components/CommentList";
import { useSession } from "next-auth/react";
import { getPostWithCommentsAndAllPosts } from "@/app/utils/graphqlRequest";
import Loading from "@/app/components/Loading";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faComment, faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { getLikeState, setLikeState } from "@/services/commentsService";

export default function Post({ params }) {
  const postUri = params.uri;
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [pageInfo, setPageInfo] = useState({});
  const [loading, setLoading] = useState(false);
  const commentFormRef = useRef(null);
  const { data: session } = useSession();
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const fetchPostAndComments = async () => {
      try {
        const { post, allPosts } = await getPostWithCommentsAndAllPosts(
          postUri
        );
        setPost(post);
        setComments(post.comments.nodes);
        setPageInfo(post.comments.pageInfo);
        setAllPosts(allPosts.filter((p) => p.uri !== post.uri));

        if (session) {
          const likedPosts = await getLikeState(session.user.id);
          setLiked(likedPosts.includes(post.id));
        }
      } catch (error) {
        console.error("Error fetching post:", error);
      }
    };

    fetchPostAndComments();
  }, [postUri, session]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [postUri]);

  const loadMoreComments = async () => {
    if (loading || !pageInfo.hasNextPage) return;

    setLoading(true);

    try {
      const { post } = await getPostWithCommentsAndAllPosts(
        postUri,
        pageInfo.endCursor
      );
      setComments((prevComments) => [...prevComments, ...post.comments.nodes]);
      setPageInfo(post.comments.pageInfo);
    } catch (error) {
      console.error("Error fetching more comments:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!post) {
    return <Loading />;
  }

  const handleLike = async () => {
    if (!session) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const newLikedState = !liked;
      setLiked(newLikedState);

      await setLikeState(session.user.id, post.id, newLikedState);
    }
  };

  const handleComment = () => {
    if (!session) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      commentFormRef.current.focusTextarea();
    }
  };

  return (
    <main>
      <div className="max-w-[70%] mx-auto p-5">
        <div className="border border-[#30363d] rounded-md overflow-hidden shadow-md p-5 mb-5 bg-[#0D1117]">
          {post.featuredImage && post.featuredImage.node && (
            <img
              src={post.featuredImage.node.sourceUrl}
              alt={post.featuredImage.node.altText}
              className="w-full h-auto object-cover"
            />
          )}
          <h1 className="text-2xl font-bold my-3">{post.title}</h1>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
        <div className="flex flex-col sm:flex-row justify-between">
          <button
            onClick={handleLike}
            className={`btn-cmnt px-3 py-2 sm:px-4 sm:py-3 rounded-full text-lg sm:text-xl font-semibold bg-gray-900 ${
              liked ? "text-royalblue" : "text-white"
            }`}
          >
            {liked ? "Liked" : "Like"}{" "}
            <FontAwesomeIcon
              icon={faThumbsUp}
              className={`${
                liked ? "text-royalblue" : "text-white"
              } hover:text-royalblue`}
            />
          </button>
          <button
            onClick={handleComment}
            className="btn-cmnt px-3 py-2 sm:px-4 sm:py-3 rounded-full text-white text-lg sm:text-xl font-semibold bg-gray-900 mt-2 sm:mt-0"
          >
            Comment <FontAwesomeIcon icon={faComment} />
          </button>
        </div>
        {session && (
          <CommentForm
            postUri={post.id}
            ref={commentFormRef}
            onCommentAdded={() => {
              getPostWithCommentsAndAllPosts(post.uri).then(({ post }) => {
                setComments(post.comments.nodes);
                setPageInfo(post.comments.pageInfo);
              });
            }}
          />
        )}
        <CommentList
          comments={comments}
          postId={post.id}
          onCommentAdded={() => {
            getPostWithCommentsAndAllPosts(post.uri).then(({ post }) => {
              setComments(post.comments.nodes);
              setPageInfo(post.comments.pageInfo);
            });
          }}
        />
        <div className="text-center mt-5">
          {pageInfo.hasNextPage && (
            <button
              onClick={loadMoreComments}
              disabled={loading}
              className="px-3 py-1 text-lg font-semibold border-none rounded-full bg-slate-300 text-slate-900 cursor-pointer"
            >
              {loading ? "Loading..." : "Show More"}
            </button>
          )}
        </div>
      </div>
      <div className="max-w-[70%] mx-auto p-5">
        <h2 className="text-2xl font-bold mb-5">Other Posts</h2>
        <div className="grid gap-5 mt-5 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
          {allPosts.map((post) => (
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
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
