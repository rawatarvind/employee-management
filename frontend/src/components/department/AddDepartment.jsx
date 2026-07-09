import { useState } from "react";
import { toast } from "react-toastify";
import { createDepartment } from "../../api/departmentApi";

export default function AddDepartment({ onAdded }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async () => {
    try {
      await createDepartment(form);

      toast.success("Department added successfully");

      setForm({
        name: "",
        description: "",
      });

      onAdded();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add department");
    }
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Add Department</h5>
      </div>

      <div className="card-body">

        <div className="mb-3">
          <label>Name</label>
          <input
            className="form-control"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Description</label>
          <input
            className="form-control"
            name="description"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <button
          className="btn btn-success"
          onClick={submit}
        >
          Add Department
        </button>

      </div>
    </div>
  );
}
