import * as employeeService from "../services/employeeService.js";
import { successResponse } from "../utils/response.js";

// CREATE EMPLOYEE
export const create = async (req, res, next) => {
  try {
    const employee = await employeeService.createEmployee(req.body);

    return successResponse(res, employee, "Employee created", 201);
  } catch (err) {
    next(err);
  }
};

// GET ALL EMPLOYEES
export const getAll = async (req, res, next) => {
  try {
    const result = await employeeService.getEmployees(req.query);

    return successResponse(res, result, "Employees fetched successfully");
  } catch (err) {
    next(err);
  }
};

// GET EMPLOYEE BY ID
export const getById = async (req, res, next) => {
  try {
    const employee = await employeeService.getEmployeeById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    return successResponse(res, employee, "Employee fetched successfully");
  } catch (err) {
    next(err);
  }
};

// UPDATE EMPLOYEE
export const update = async (req, res, next) => {
  try {
    const employee = await employeeService.updateEmployee(
      req.params.id,
      req.body
    );

    return successResponse(res, employee, "Employee updated successfully");
  } catch (err) {
    next(err);
  }
};

// DELETE EMPLOYEE
export const remove = async (req, res, next) => {
  try {
    await employeeService.deleteEmployee(req.params.id);

    return successResponse(res, null, "Employee deleted successfully");
  } catch (err) {
    next(err);
  }
};

export const deleteEmployee = async (id) => {
  const employee = await Employee.findByPk(id);

  if (!employee) {
    throw new Error("Employee not found");
  }

  await employee.destroy();

  return true;
};
