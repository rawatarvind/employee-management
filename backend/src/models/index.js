import sequelize from "../config/dbConnection.js";

import User from "./User.js";
import Employee from "./Employee.js";
import Department from "./Department.js";

/* =========================
   DEFINE RELATIONSHIPS
========================= */

// Department → Employees (1:M)
Department.hasMany(Employee, {
  foreignKey: "departmentId",
  onDelete: "CASCADE"
});

Employee.belongsTo(Department, {
  foreignKey: "departmentId"
});

// User → Employee (1:1)
User.hasOne(Employee, {
  foreignKey: "userId",
  onDelete: "CASCADE"
});

Employee.belongsTo(User, {
  foreignKey: "userId"
});

/* =========================
   EXPORT MODELS
========================= */

export {
  sequelize,
  User,
  Employee,
  Department
};
