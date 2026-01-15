import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header style={{ padding: '20px', backgroundColor: '#f2f2f2' }}>
      <Link to="/" style={{ marginRight: '20px' }}>Home</Link>
      <Link to="/create">Create Post</Link>
    </header>
  );
}

export default Header;
