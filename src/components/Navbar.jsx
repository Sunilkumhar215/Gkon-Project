import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom px-4 py-3">
      <div className="container-fluid">
        <span className="navbar-brand mb-0 h1 text-secondary">Overview</span>
        <div className="d-flex align-items-center">
          <span className="me-3 text-dark fw-bold">Welcome, {user?.name || 'User'}</span>
          <img 
            src="https://ui-avatars.com/api/?name=User" 
            alt="profile" 
            className="rounded-circle" 
            width="40" 
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;