import { Link, Outlet, useNavigate } from "react-router-dom";

export default function Layout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container-fluid">
      <div className="row">

        {/* Sidebar */}
        <div className="col-md-2 bg-dark text-white min-vh-100 p-3">

          <h4 className="mb-4 text-center">
            Employee EMS
          </h4>

          <div className="d-grid gap-2">

            <Link
              className="btn btn-outline-info"
              to="/dashboard"
            >
              📊 Dashboard
            </Link>

            <Link
              className="btn btn-outline-light"
              to="/employees"
            >
              👨‍💼 Employees
            </Link>

            <Link
              className="btn btn-outline-light"
              to="/departments"
            >
              🏢 Departments
            </Link>

            <button
              className="btn btn-danger mt-5"
              onClick={logout}
            >
              🚪 Logout
            </button>

          </div>

        </div>

        {/* Main Content */}
        <div className="col-md-10 p-4">
          <Outlet />
        </div>

      </div>
    </div>
  );
}
