import { DataTypes, Model } from "sequelize";
import sequelize from "../config/dbConnection.js";
import Department from "./Department.js";

class Employee extends Model {}

Employee.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    phone: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    salary: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },

    departmentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "departments",
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "Employee",
    tableName: "employees",
    timestamps: true,
  }
);

// Association
Employee.belongsTo(Department, {
  foreignKey: "departmentId",
  as: "department",
});

Department.hasMany(Employee, {
  foreignKey: "departmentId",
  as: "employees",
});

export default Employee;
