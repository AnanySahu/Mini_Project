import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { connectToDB } from "../../lib/mongodb";
import User from "../../models/User";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  try {
    await connectToDB();

    const normalizedUsername = username.toLowerCase();

    const user = await User.findOne({ username: normalizedUsername });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "User not found" });
    }

    const validPassword = bcrypt.compareSync(password, user.password);
    if (!validPassword) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid password" });
    }

    // JWT token (you can store in cookie or return to frontend)
    const token = jwt.sign(
      { username: user.username },
      process.env.JWT_SECRET || "MY_SECRET_KEY_123",
      { expiresIn: "7d" }
    );

    // Set HttpOnly cookie
    res.setHeader(
      "Set-Cookie",
      `authToken=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`
    );

    return res.json({
      success: true,
      message: "Login successful",
      user: { username: user.username },
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
}
