import { useEffect, useState } from "react";
import api from "../api/axios";
import EmployeeDepartmentChart from "../components/dashboard/EmployeeDepartmentChart";

export default function Dashboard() {
  const [stats, setStats] = useState({
    employeeCount: 0,
    departmentCount: 0,
    averageSalary: 0,
    highestSalary: 0,
    employeesPerDepartment: [],
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get("/dashboard");
      setStats(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Dashboard</h2>

      <div className="row">

        <div className="col-md-3">
          <div className="card text-bg-primary mb-3">
            <div className="card-body">
              <h5>Total Employees</h5>
              <h2>{stats.employeeCount}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-bg-success mb-3">
            <div className="card-body">
              <h5>Total Departments</h5>
              <h2>{stats.departmentCount}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-bg-warning mb-3">
            <div className="card-body">
              <h5>Average Salary</h5>
              <h2>₹ {Math.round(stats.averageSalary)}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-bg-danger mb-3">
            <div className="card-body">
              <h5>Highest Salary</h5>
              <h2>₹ {stats.highestSalary}</h2>
            </div>
          </div>
        </div>

      </div>

      <EmployeeDepartmentChart
        data={stats.employeesPerDepartment}
      />
    </div>
  );
}
