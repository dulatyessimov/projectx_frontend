import React, { useState } from 'react';
import { createPost } from '../services/api';
import { useNavigate } from 'react-router-dom';

function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [authorId, setAuthorId] = useState(1); // Replace with real user ID
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    createPost({ title, content, authorId })
      .then(() => navigate('/')) // go back to home
      .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Create New Post</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            style={{ width: '300px', padding: '5px', marginBottom: '10px' }}
          />
        </div>
        <div>
          <textarea
            placeholder="Content"
            value={content}
            onChange={e => setContent(e.target.value)}
            required
            style={{ width: '300px', height: '150px', padding: '5px', marginBottom: '10px' }}
          />
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default CreatePost;
