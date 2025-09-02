import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    // Main nav container
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* --- CHANGE 1: "Evently" ab ek non-clickable brand name hai --- */}
        <div>
          <span className="text-2xl font-bold text-gray-800">Evently</span>
        </div>

        {/* --- CHANGE 2: Right side mein "Home" link add kiya gaya hai --- */}
        <div>
          {user ? (
            // Logged-in user view
            <div className="flex items-center gap-4">
              <Link to="/" className="text-gray-600 hover:text-blue-500">Home</Link> {/* Naya Home link */}
              <Link to="/dashboard" className="text-gray-600 hover:text-blue-500">My Dashboard</Link>
              <span className="text-gray-800">Hi, {user.details.username}</span>
              <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors">Logout</button>
            </div>
          ) : (
            // Logged-out user view
            <div className="flex items-center gap-4">
              <Link to="/" className="text-gray-600 hover:text-blue-500">Home</Link> {/* Naya Home link */}
              <Link to="/login" className="text-gray-600 hover:text-blue-500">Login</Link>
              <Link to="/register" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

