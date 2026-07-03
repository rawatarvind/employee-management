import Department from "../models/Department.js";

export const createDepartment = async ({ name, description }) => {
  const existing = await Department.findOne({ where: { name } });

  if (existing) {
    throw new Error("Department already exists");
  }

  const department = await Department.create({
    name,
    description,
  });

  return department;
};

export const getDepartments = async () => {
  return await Department.findAll({
    order: [["id", "ASC"]],
  });
};

export const getDepartmentById = async (id) => {
  return await Department.findByPk(id);
};

export const updateDepartment = async (id, data) => {
  const department = await Department.findByPk(id);

  if (!department) {
    throw new Error("Department not found");
  }

  await department.update(data);

  return department;
};

export const deleteDepartment = async (id) => {
  const department = await Department.findByPk(id);

  if (!department) {
    throw new Error("Department not found");
  }

  await department.destroy();
};
