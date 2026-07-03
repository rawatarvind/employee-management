import { generateToken, verifyToken } from "./utils/jwt.js";

const payload = {
  id: 1,
  email: "admin@company.com",
  role: "admin",
};

const token = generateToken(payload);

console.log("Generated Token:");
console.log(token);

console.log("\nDecoded Token:");
console.log(verifyToken(token));
