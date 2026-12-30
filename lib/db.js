import mysql from "mysql2/promise";

export const db = mysql.createPool({
  socketPath: process.env.DB_SOCKET || "/run/mysqld/mysqld.sock",
  user: process.env.DB_USER || "portofolio",
  password: process.env.DB_PASSWORD || "portofolio",
  database: process.env.DB_NAME || "portofolio",
  connectionLimit: 5,
});
