// services/delete-comment.js
const FIREBASE_URL = 'https://database-3fa17-default-rtdb.asia-southeast1.firebasedatabase.app/';

// export const getDeletedComments = async (type, userName = null) => {
//   try {
//     const url = type === "local" && userName 
//       ? `${FIREBASE_URL}/deletedComments/local/${userName}.json` 
//       : `${FIREBASE_URL}/deletedComments/${type}.json`;
      
//     const response = await fetch(url);
//     const data = await response.json();
//     return data ? Object.keys(data) : [];
//   } catch (error) {
//     console.error(`Error fetching ${type} deleted comments:`, error);
//     return [];
//   }
// };

export const getDeletedCommentsWithKeys = async (type, userName = null) => {
  try {
    const url = type === "local" && userName
      ? `${FIREBASE_URL}/deletedComments/local/${userName}.json`
      : `${FIREBASE_URL}/deletedComments/${type}.json`;

    const response = await fetch(url);
    const data = await response.json();
    return data ? { ids: Object.keys(data), data } : { ids: [], data: {} };
  } catch (error) {
    console.error(`Error fetching ${type} deleted comments:`, error);
    return { ids: [], data: {} };
  }
};

export const removeObsoleteDeletedComments = async (type, obsoleteIds, userName = null) => {
  try {
    const baseUrl = type === "local" && userName
      ? `${FIREBASE_URL}/deletedComments/local/${userName}`
      : `${FIREBASE_URL}/deletedComments/${type}`;
    
    const deletePromises = obsoleteIds.map(id => 
      fetch(`${baseUrl}/${id}.json`, { method: 'DELETE' })
    );

    await Promise.all(deletePromises);
  } catch (error) {
    console.error(`Error removing obsolete ${type} deleted comments:`, error);
  }
};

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