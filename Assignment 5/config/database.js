const { Sequelize } = require("sequelize");
const mysql = require("mysql2/promise");
require("dotenv").config();

async function createDatabaseIfNotExists() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || ""
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || "assignment5_db"}\``
  );

  await connection.end();
}

const sequelize = new Sequelize(
  process.env.DB_NAME || "assignment5_db",
  process.env.DB_USER || "root",
  process.env.DB_PASSWORD || "",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    logging: false
  }
);

module.exports = { sequelize, createDatabaseIfNotExists };
