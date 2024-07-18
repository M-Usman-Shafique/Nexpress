const FIREBASE_URL = 'https://database-3fa17-default-rtdb.asia-southeast1.firebasedatabase.app/';

// Fetch deleted comments from either "global" or "local" database
export const getDeletedComments = async (type, userName = null) => {
  try {
    const url = type === "local" && userName 
      ? `${FIREBASE_URL}/deletedComments/local/${userName}.json` 
      : `${FIREBASE_URL}/deletedComments/${type}.json`;
      
    const response = await fetch(url);
    const data = await response.json();
    return data ? Object.keys(data) : [];
  } catch (error) {
    console.error(`Error fetching ${type} deleted comments:`, error);
    return [];
  }
};

// Globally delete a comment
export const deleteCommentGlobally = async (commentId) => {
  try {
    await fetch(`${FIREBASE_URL}/deletedComments/global/${commentId}.json`, {
      method: 'PUT',
      body: JSON.stringify(true),
    });
  } catch (error) {
    console.error('Error deleting comment globally:', error);
  }
};

// Locally delete a comment for a specific user
export const deleteCommentLocally = async (commentId, userName) => {
  try {
    await fetch(`${FIREBASE_URL}/deletedComments/local/${userName}/${commentId}.json`, {
      method: 'PUT',
      body: JSON.stringify(true),
    });
  } catch (error) {
    console.error('Error deleting comment locally:', error);
  }
};