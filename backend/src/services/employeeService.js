import Employee from "../models/Employee.js";
import Department from "../models/Department.js";

export const createEmployee = async (data) => {
  const { name, email, phone, salary, departmentId } = data;

  const existing = await Employee.findOne({
    where: { email },
  });

  if (existing) {
    throw new Error("Employee already exists");
  }

  const department = await Department.findByPk(departmentId);

  if (!department) {
    throw new Error("Department not found");
  }

  return await Employee.create({
    name,
    email,
    phone,
    salary,
    departmentId,
  });
};

export const getEmployees = async () => {
  return await Employee.findAll({
    include: [
      {
        model: Department,
        as: "department",
        attributes: ["id", "name"],
      },
    ],
    order: [["id", "ASC"]],
  });
};

export const getEmployeeById = async (id) => {
  return await Employee.findByPk(id, {
    include: [
      {
        model: Department,
        as: "department",
        attributes: ["id", "name"],
      },
    ],
  });
};

export const updateEmployee = async (id, data) => {
  const employee = await Employee.findByPk(id);

  if (!employee) {
    throw new Error("Employee not found");
  }

  await employee.update(data);

  return employee;
};

export const deleteEmployee = async (id) => {
  const employee = await Employee.findByPk(id);

  if (!employee) {
    throw new Error("Employee not found");
  }

  await employee.destroy();
};
