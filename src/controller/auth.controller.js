import * as Auth from "../models/auth.model.js";
import {
  hashPassword,
  comparePassword,
  generateToken,
} from "../utils/auth.js";

export const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existing = await Auth.findUserByEmail(email);
    if (existing)
      return res.status(400).json({ message: "Usuario ya existe" });

    const hashed = await hashPassword(password);

    const user = await Auth.createUser({
      ...req.body,
      password: hashed,
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Se requiere email y password" });
    }

    const user = await Auth.findUserByEmail(email);
    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    const valid = await comparePassword(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: "Contraseña incorrecta" });
    }

    const token = generateToken(user);

    res.json({
      message: "Login exitoso",
      token,
      user: {
        id: user.id,
        email: user.email,
        nombre: user.nombre,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};