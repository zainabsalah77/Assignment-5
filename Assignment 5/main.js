require("dotenv").config();
const express = require("express");
const { sequelize, createDatabaseIfNotExists } = require("./config/database");
require("./models");

const userRoutes = require("./modules/user/user.routes");
const postRoutes = require("./modules/post/post.routes");
const commentRoutes = require("./modules/comment/comment.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Assignment 5 API is running" });
});

app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

async function startServer() {
  try {
    await createDatabaseIfNotExists();
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
}

startServer();
