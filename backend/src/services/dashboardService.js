import { Employee, Department } from "../models/index.js";
import { fn, col } from "sequelize";

export const getDashboardData = async () => {
  const employeeCount = await Employee.count();

  const departmentCount = await Department.count();

  const averageSalary = await Employee.findOne({
    attributes: [[fn("AVG", col("salary")), "avgSalary"]],
    raw: true,
  });

  const highestSalary = await Employee.findOne({
    attributes: [[fn("MAX", col("salary")), "maxSalary"]],
    raw: true,
  });

  const employeesPerDepartment = await Department.findAll({
    attributes: [
      "name",
      [fn("COUNT", col("Employees.id")), "count"],
    ],
    include: [
      {
        model: Employee,
        attributes: [],
      },
    ],
    group: ["Department.id"],
    raw: true,
  });

  return {
    employeeCount,
    departmentCount,
    averageSalary: Number(averageSalary.avgSalary || 0),
    highestSalary: Number(highestSalary.maxSalary || 0),
    employeesPerDepartment,
  };
};
