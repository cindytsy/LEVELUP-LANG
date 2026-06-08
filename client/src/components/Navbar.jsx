import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpenCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <BookOpenCheck aria-hidden="true" />
        <span>LEVELUP LANG</span>
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        {isAuthenticated ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/goals/new">Study Goal</NavLink>
            <NavLink to="/quiz">Quiz</NavLink>
            {user?.role === 'admin' && <NavLink to="/admin/questions">Questions</NavLink>}
            <button className="link-button" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink className="nav-cta" to="/register">Get Started</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
