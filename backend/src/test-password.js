import { hashPassword, comparePassword } from "./utils/password.js";

const password = "Employee@123";

const hashed = await hashPassword(password);

console.log("Hash:", hashed);

const matched = await comparePassword(password, hashed);

console.log("Password Match:", matched);
