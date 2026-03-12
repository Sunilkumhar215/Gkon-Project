import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  return (
    <div className="d-flex">
      {/* Sidebar Section */}
      <Sidebar />

      {/* Main Content Section */}
      <div className="w-100 bg-light">
        <Navbar />
        
        <div className="p-4">
          <div className="row g-4">
            {/* Stats Card 1 */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-3">
                <div className="card-body">
                  <h6 className="text-muted">Total Users</h6>
                  <h2 className="fw-bold">1,250</h2>
                  <span className="text-success small">↑ 12% increase</span>
                </div>
              </div>
            </div>
            {/* Stats Card 2 */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-3">
                <div className="card-body">
                  <h6 className="text-muted">Total Sales</h6>
                  <h2 className="fw-bold">₹45,000</h2>
                  <span className="text-primary small">Today's collection</span>
                </div>
              </div>
            </div>
            {/* Stats Card 3 */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-3">
                <div className="card-body">
                  <h6 className="text-muted">Pending Tasks</h6>
                  <h2 className="fw-bold">15</h2>
                  <span className="text-danger small">Requires attention</span>
                </div>
              </div>
            </div>
          </div>

          {/* Table Section */}
          <div className="mt-5 card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="mb-4">Recent Activities</h5>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th>
                      <th>User</th>
                      <th>Action</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>#101</td>
                      <td>Aryan</td>
                      <td>Login</td>
                      <td><span className="badge bg-success">Success</span></td>
                    </tr>
                    <tr>
                      <td>#102</td>
                      <td>John Doe</td>
                      <td>File Upload</td>
                      <td><span className="badge bg-warning">Pending</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;