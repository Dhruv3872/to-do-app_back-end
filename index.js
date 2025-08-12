import express from "express";
//ORM for MySQL:
import { Sequelize } from "sequelize";
// to load environment variables from a .env file into process.env:
import "dotenv/config";
import { env } from "process";

var app = express();
console.log("Hello from your Node.js project!");

// console.log(process.env); // Confirmed that 'dotenv' package is up and running.
//mysql connection:
const sequelize = new Sequelize(env.DB_NAME, env.DB_USERNAME, env.DB_PASSWORD, {
  host: env.HOST,
  dialect: "mysql",
});

//Establish connection with mysql:
try {
  await sequelize.authenticate();
  console.log("Connection has been established successfully.");
} catch (error) {
  console.error("Unable to connect to the database:", error);
}
