import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaBuilding, FaTrash, FaEdit } from "react-icons/fa";

import AddDepartment from "../components/department/AddDepartment";
import EditDepartment from "../components/department/EditDepartment";

import {
  getDepartments,
  deleteDepartment,
} from "../api/departmentApi";

export default function Departments() {
  const [departments, setDepartments] = useState([]);

  const [showEdit, setShowEdit] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  const loadDepartments = async () => {
    try {
      const data = await getDepartments();
      setDepartments(data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load departments");
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const openEdit = (department) => {
    setSelectedDepartment(department);
    setShowEdit(true);
  };

  const removeDepartment = async (id) => {
    if (!window.confirm("Delete this department?")) return;

    try {
      await deleteDepartment(id);

      toast.success("Department deleted successfully");

      loadDepartments();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Delete failed"
      );
    }
  };

  return (
    <div className="container mt-4">

      <h2 className="mb-4">
        <FaBuilding className="me-2" />
        Department Management
      </h2>

      <AddDepartment onAdded={loadDepartments} />

      <div className="card shadow mt-4">

        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">Departments</h5>
        </div>

        <div className="card-body">

          <table className="table table-striped table-hover">

            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Description</th>
                <th width="150">Action</th>
              </tr>
            </thead>

            <tbody>

              {departments.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center">
                    No Departments Found
                  </td>
                </tr>
              ) : (
                departments.map((dept) => (
                  <tr key={dept.id}>
                    <td>{dept.id}</td>
                    <td>{dept.name}</td>
                    <td>{dept.description}</td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => openEdit(dept)}
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeDepartment(dept.id)}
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

      <EditDepartment
        show={showEdit}
        handleClose={() => setShowEdit(false)}
        department={selectedDepartment}
        onUpdated={loadDepartments}
      />

    </div>
  );
}
