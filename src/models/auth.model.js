import pool from "../config/db.js";

export const findUserByEmail = async (email) => {
  const [rows] = await pool.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
  return rows[0];
};

export const createUser = async (user) => {
  const { nombre, apellidos, celular, email, password } = user;

  const [result] = await pool.query(
    `INSERT INTO users (nombre, apellidos, celular, email, password)
     VALUES (?, ?, ?, ?, ?)`,
    [nombre, apellidos, celular, email, password]
  );

  return { id: result.insertId, nombre, apellidos, celular, email };
};