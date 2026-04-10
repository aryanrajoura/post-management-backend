import React, { useEffect, useState } from 'react';
import axios from 'axios';

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/posts');
      setPosts(res.data);
    } catch (error) {
      console.log('Error fetching posts:', error);
    }
  };

  return (
    <div>
      <h2>All Posts</h2>
      {posts.map((post) => (
        <div
          key={post._id}
          style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}
        >
          <h3>{post.title}</h3>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}

export default PostList;
