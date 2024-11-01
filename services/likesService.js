// services/commentsService.js
export const FIREBASE_URL =
  "https://nexpress-7efe3-default-rtdb.asia-southeast1.firebasedatabase.app/";

export const setLikeState = async (userId, postId, liked) => {
  try {
    const url = `${FIREBASE_URL}/likedPosts/${userId}/${postId}.json`;
    const postLikesUrl = `${FIREBASE_URL}/postLikes/${postId}/${userId}.json`;

    if (liked) {
      await fetch(url, {
        method: "PUT",
        body: JSON.stringify(true),
      });
      await fetch(postLikesUrl, {
        method: "PUT",
        body: JSON.stringify(true),
      });
    } else {
      await fetch(url, {
        method: "DELETE",
      });
      await fetch(postLikesUrl, {
        method: "DELETE",
      });
    }
  } catch (error) {
    console.error("Error updating like status:", error);
  }
};

export const getLikeState = async (userId) => {
  try {
    const response = await fetch(`${FIREBASE_URL}/likedPosts/${userId}.json`);
    const data = await response.json();
    return data ? Object.keys(data) : [];
  } catch (error) {
    console.error("Error fetching liked posts for user:", error);
    return [];
  }
};

export const getLikeCount = async (postId) => {
  try {
    const response = await fetch(`${FIREBASE_URL}/postLikes/${postId}.json`);
    const data = await response.json();
    return data ? Object.keys(data).length : 0;
  } catch (error) {
    console.error("Error fetching like count for post:", error);
    return 0;
  }
};