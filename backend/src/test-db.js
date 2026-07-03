import sequelize from "./config/dbConnection.js";

(async () => {
  try {
    await sequelize.authenticate();
    console.log("DB Connection OK");

    await sequelize.sync({ alter: false });

    console.log("Models synced successfully");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
