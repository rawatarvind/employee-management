'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("users", "role", {
      type: Sequelize.ENUM("admin", "manager", "employee"),
      allowNull: false,
      defaultValue: "employee",
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn("users", "role");
  },
};
