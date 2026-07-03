import app from "./app.js";
import env from "./config/env.js";
import { connectDB } from "./config/dbConnection.js";

const startServer = async () => {
  try {
    // Connect to PostgreSQL
    await connectDB();

    // Start Express server
    app.listen(env.port, () => {
      console.log(`
=================================
 Employee Management API
=================================
 Environment : ${env.nodeEnv}
 Port        : ${env.port}
=================================
`);
    });
  } catch (error) {
    console.error("Failed to start application");
    console.error(error);
    process.exit(1);
  }
};

startServer();
