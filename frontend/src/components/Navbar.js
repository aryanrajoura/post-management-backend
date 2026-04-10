import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand fw-bold" to="/">
        📝 Post Manager
      </Link>

      <div className="ms-auto d-flex align-items-center">
        {token && user && (
          <span className="text-success me-3">
            {user.name} ({user.role})
          </span>
        )}

        {!token ? (
          <Link className="btn btn-outline-light btn-sm" to="/login">
            Login
          </Link>
        ) : (
          <button onClick={logout} className="btn btn-danger btn-sm">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
