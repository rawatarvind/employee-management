import { useEffect, useState } from "react";
import api from "../api/axios";
import AddEmployee from "../components/AddEmployee";
import EditEmployee from "../components/EditEmployee";
import { toast } from "react-toastify";
import {
  FaTrash,
  FaEdit,
  FaUsers,
  FaSearch,
} from "react-icons/fa";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const [showEdit, setShowEdit] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const fetchEmployees = async (searchText = "") => {
    try {
      const res = await api.get(`/employees?search=${searchText}`);
      setEmployees(res.data.data.employees);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load employees");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEmployees(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const deleteEmployee = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await api.delete(`/employees/${id}`);
      toast.success("Employee deleted successfully");
      fetchEmployees(search);
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const openEdit = (employee) => {
    setSelectedEmployee(employee);
    setShowEdit(true);
  };

  return (
    <div className="container mt-4">

      <h2 className="page-title mb-4">
        <FaUsers className="me-2" />
        Employee Management Dashboard
      </h2>

      <div className="row mb-4">

        <div className="col-md-6">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Total Employees</h5>
              <h1 className="text-primary">
                {employees.length}
              </h1>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Departments</h5>
              <h1 className="text-success">
                {
                  new Set(
                    employees.map((e) => e.Department?.name)
                  ).size
                }
              </h1>
            </div>
          </div>
        </div>

      </div>

      <AddEmployee onAdded={() => fetchEmployees(search)} />

      <div className="card shadow mt-4">

        <div className="card-header bg-dark text-white">

          <div className="row">

            <div className="col-md-6">
              <h5 className="mb-0">Employees</h5>
            </div>

            <div className="col-md-6">

              <div className="input-group">

                <span className="input-group-text">
                  <FaSearch />
                </span>

                <input
                  className="form-control"
                  placeholder="Search employee..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

            </div>

          </div>

        </div>

        <div className="card-body">

          <table className="table table-striped table-hover">

            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Salary</th>
                <th>Department</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {employees.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center">
                    No Employees Found
                  </td>
                </tr>
              ) : (
                employees.map((emp) => (
                  <tr key={emp.id}>

                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>
                    <td>₹ {emp.salary}</td>
                    <td>{emp.Department?.name}</td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => openEdit(emp)}
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteEmployee(emp.id)}
                      >
                        <FaTrash />
                      </button>

                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </div>

      <EditEmployee
        show={showEdit}
        handleClose={() => setShowEdit(false)}
        employee={selectedEmployee}
        onUpdated={() => fetchEmployees(search)}
      />

    </div>
  );
}
