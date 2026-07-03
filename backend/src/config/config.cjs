require("dotenv").config();

const getEnv = (key) => {
  const val = process.env[key];
  if (!val) {
    throw new Error(`Missing env variable: ${key}`);
  }
  return val;
};

module.exports = {
  development: {
    username: getEnv("DB_USER"),
    password: String(getEnv("DB_PASSWORD")),
    database: getEnv("DB_NAME"),
    host: getEnv("DB_HOST"),
    port: Number(getEnv("DB_PORT")),
    dialect: "postgres",
    logging: false
  }
};
