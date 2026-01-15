import React, { useEffect, useState } from 'react';
import { getPosts } from '../services/api';
import PostCard from '../components/PostCard';

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getPosts()
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>All Posts</h1>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
}

export default Home;
