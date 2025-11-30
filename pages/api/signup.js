import bcrypt from "bcryptjs";
import { connectToDB } from "../../lib/mongodb";
import User from "../../models/User";


export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ message: "Method not allowed" });

  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ message: "Missing fields" });

  try {
    await connectToDB();

    const normalizedUsername = username.toLowerCase();

    const existingUser = await User.findOne({ username: normalizedUsername });
    if (existingUser)
      return res.status(409).json({ message: "Username already exists" });

    const hashedPassword = bcrypt.hashSync(password, 10);

    await User.create({
      username: normalizedUsername,
      password: hashedPassword,
    });

    return res
      .status(201)
      .json({ message: "Signup successful!", success: true });

  } catch (error) {
    console.error("Signup Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
}
