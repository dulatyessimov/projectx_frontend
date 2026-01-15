import React from 'react';

function PostCard({ post }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0' }}>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
    </div>
  );
}

export default PostCard;
