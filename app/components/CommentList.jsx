// app/components/CommentList.jsx
import Comment from "./Comment";

function CommentList({ comments, postId, onCommentAdded }) {
  const nestComments = (commentList) => {
    const commentMap = {};

    commentList.forEach((comment) => {
      commentMap[comment.id] = { ...comment, children: [] };
    });

    const nestedComments = [];
    commentList.forEach((comment) => {
      if (comment.parentId && commentMap[comment.parentId]) {
        commentMap[comment.parentId].children.push(commentMap[comment.id]);
      } else {
        nestedComments.push(commentMap[comment.id]);
      }
    });

    return nestedComments;
  };

  const renderComments = (comments) => {
    return comments.map((comment) => (
      <Comment
        key={comment.id}
        comment={comment}
        postId={postId}
        onCommentAdded={onCommentAdded}
      >
        {comment.children &&
          comment.children.length > 0 &&
          renderComments(comment.children)}
      </Comment>
    ));
  };

  const nestedComments = nestComments(comments);

  return <div className="comment-list">{renderComments(nestedComments)}</div>;
}

export default CommentList;