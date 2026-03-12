import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();

  return (
    <div className="bg-dark text-white vh-100 p-3 position-sticky top-0" style={{ width: '250px' }}>
      <h4 className="text-center mb-4 text-primary">Admin Panel</h4>
      <hr />
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item mb-2">
          <Link to="/dashboard" className="nav-link text-white active">
            <i className="bi bi-speedometer2 me-2"></i> Dashboard
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="/users" className="nav-link text-white">
            <i className="bi bi-people me-2"></i> Users
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="/settings" className="nav-link text-white">
            <i className="bi bi-gear me-2"></i> Settings
          </Link>
        </li>
      </ul>
      <hr />
      <button onClick={logout} className="btn btn-danger w-100">
        Logout
      </button>
    </div>
  );
};

export default Sidebar;