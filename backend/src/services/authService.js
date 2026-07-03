import User from "../models/User.js";
import { hashPassword, comparePassword } from "../utils/password.js";
import { generateToken } from "../utils/jwt.js";

class AuthService {

  async register(userData) {

    const existingUser = await User.findOne({
      where: {
        email: userData.email,
      },
    });

    if (existingUser) {
      throw new Error("Email already registered.");
    }

    const hashedPassword = await hashPassword(userData.password);

    const user = await User.create({
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      role: userData.role || "employee",
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }

  async login(email, password) {

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      throw new Error("Invalid email or password.");
    }

    const validPassword = await comparePassword(
      password,
      user.password
    );

    if (!validPassword) {
      throw new Error("Invalid email or password.");
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}

export default new AuthService();
