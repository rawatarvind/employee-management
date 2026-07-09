import { useEffect, useState } from "react";
import api from "../api/axios";
import { getDepartments } from "../api/departmentApi";
import { FaPlusCircle } from "react-icons/fa";

export default function AddEmployee({ onAdded }) {
  const [departments, setDepartments] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    salary: "",
    departmentId: "",
  });

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      const data = await getDepartments();
      setDepartments(data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async () => {
    try {
      await api.post("/employees", form);
     
      toast.success("Employee added successfully!");

      setForm({
        name: "",
        email: "",
        phone: "",
        salary: "",
        departmentId: "",
      });

      onAdded();
    } catch (err) {
      console.log(err.response?.data);
      alert(JSON.stringify(err.response?.data || err.message));
    }
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">
          <FaPlusCircle className="me-2" />
          Add Employee
        </h4>
      </div>

      <div className="card-body">
        <div className="row">

          <div className="col-md-6 mb-3">
            <label className="form-label">Name</label>
            <input
              className="form-control"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Email</label>
            <input
              className="form-control"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Phone</label>
            <input
              className="form-control"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Salary</label>
            <input
              className="form-control"
              name="salary"
              value={form.salary}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Department</label>

            <select
              className="form-select"
              name="departmentId"
              value={form.departmentId}
              onChange={handleChange}
            >
              <option value="">Select Department</option>

              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

        </div>

        <button
          className="btn btn-success"
          onClick={submit}
        >
          <FaPlusCircle className="me-2" />
          Add Employee
        </button>
      </div>
    </div>
  );
}
