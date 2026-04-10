import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function Home() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem('user'));

  // Fetch posts
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/posts');
      setPosts(res.data);
    } catch (error) {
      toast.error('Failed to fetch posts');
    }
    setLoading(false);
  };

  // ADD POST
  const addPost = async () => {
    try {
      const token = localStorage.getItem('token');

      if (!token) return toast.error('Login required');
      if (!title || !content) return toast.warning('Fill all fields');

      await axios.post(
        'http://localhost:5000/api/posts',
        { title, content },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      setTitle('');
      setContent('');
      fetchPosts();
      toast.success('Post created successfully!');
    } catch (error) {
      toast.error('Failed to create post');
    }
  };

  // DELETE POST
  const deletePost = async (id) => {
    const token = localStorage.getItem('token');

    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchPosts();
      toast.success('Post deleted!');
    } catch (err) {
      toast.error('Delete failed');
    }
  };

  // START EDIT
  const startEditing = (post) => {
    setEditingPost(post);
    setTitle(post.title);
    setContent(post.content);
  };

  // UPDATE POST
  const updatePost = async () => {
    const token = localStorage.getItem('token');

    try {
      await axios.put(
        `http://localhost:5000/api/posts/${editingPost._id}`,
        { title, content },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      setEditingPost(null);
      setTitle('');
      setContent('');
      fetchPosts();
      toast.success('Post updated successfully!');
    } catch (err) {
      toast.error('Update failed');
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">📝 Post Management System</h2>

      {/* CREATE / EDIT CARD */}
      <div className="card shadow p-4 mb-4">
        <h5>{editingPost ? 'Edit Post' : 'Create Post'}</h5>

        <input
          className="form-control mb-2"
          placeholder="Enter title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="form-control mb-3"
          rows="3"
          placeholder="Write content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        {editingPost ? (
          <button className="btn btn-success" onClick={updatePost}>
            Update Post
          </button>
        ) : (
          <button className="btn btn-primary" onClick={addPost}>
            Add Post
          </button>
        )}
      </div>

      {/* POSTS */}
      <h4 className="mb-3">All Posts</h4>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary"></div>
        </div>
      ) : posts.length === 0 ? (
        <p className="text-muted">No posts yet...</p>
      ) : (
        <div className="row">
          {posts.map((post) => (
            <div className="col-md-6" key={post._id}>
              <div className="card shadow-sm mb-3 p-3">
                <h5>{post.title}</h5>
                <p>{post.content}</p>

                <small className="text-muted">👤 {post.user?.name}</small>

                <div className="mt-2">
                  {/* OWNER OR ADMIN */}
                  {user &&
                    (post.user?._id === user.id || user.role === 'admin') && (
                      <>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => startEditing(post)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deletePost(post._id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
