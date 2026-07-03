import { Sequelize } from "sequelize";
import env from "./env.js";

const sequelize = new Sequelize(
  env.database.database,
  env.database.username,
  env.database.password,
  {
    host: env.database.host,
    port: Number(env.database.port),
    dialect: "postgres",
    logging: false,
  }
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ PostgreSQL connected successfully");
  } catch (error) {
    console.error("❌ PostgreSQL connection failed");
    throw error;
  }
};

export default sequelize;
