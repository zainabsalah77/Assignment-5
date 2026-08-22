const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      validate: {
        isEmail: {
          msg: "Email must be a valid email address"
        }
      }
    },
    password: {
      type: DataTypes.STRING,
      validate: {
        checkPasswordLength(value) {
          if (value.length <= 6) {
            throw new Error("Password length must be greater than 6 characters");
          }
        }
      }
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      defaultValue: "user"
    }
  },
  {
    tableName: "users",
    hooks: {
      beforeCreate(user) {
        if (!user.name || user.name.length <= 2) {
          throw new Error("Name length must be greater than 2 characters");
        }
      }
    }
  }
);

module.exports = User;
