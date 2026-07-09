import { Op } from "sequelize";
import { Employee, Department } from "../models/index.js";

/* =========================
   CREATE EMPLOYEE
========================= */
export const createEmployee = async (data) => {
  const department = await Department.findByPk(data.departmentId);

  if (!department) {
    throw new Error("Department not found");
  }

  const employee = await Employee.create(data);

  return employee;
};

/* =========================
   GET EMPLOYEES
========================= */
export const getEmployees = async (query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const offset = (page - 1) * limit;

  const search = query.search || "";
  const departmentId = query.departmentId;

  const whereClause = {};

  if (search) {
    whereClause[Op.or] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { email: { [Op.iLike]: `%${search}%` } },
    ];
  }

  if (departmentId) {
    whereClause.departmentId = departmentId;
  }

  const { rows, count } = await Employee.findAndCountAll({
    where: whereClause,
    include: [
      {
        model: Department,
      },
    ],
    limit,
    offset,
    order: [["id", "DESC"]],
  });

  return {
    employees: rows,
    pagination: {
      totalRecords: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      limit,
    },
  };
};

/* =========================
   DELETE EMPLOYEE
========================= */
export const deleteEmployee = async (id) => {
  const employee = await Employee.findByPk(id);

  if (!employee) {
    throw new Error("Employee not found");
  }

  await employee.destroy();

  return true;
};
