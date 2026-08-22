const { User } = require("../../models");

exports.signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const user = User.build({ name, email, password, role });
    await user.save();

    res.status(201).json({
      message: "User added successfully",
      user
    });
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        message: "Validation error",
        errors: error.errors.map((err) => err.message)
      });
    }

    res.status(400).json({ message: error.message });
  }
};

exports.createOrUpdateUser = async (req, res) => {
  try {
    const [user, created] = await User.upsert(
      { id: req.params.id, ...req.body },
      { validate: false }
    );

    res.status(created ? 201 : 200).json({
      message: created ? "User created successfully" : "User updated successfully",
      user,
      created
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ["role"] }
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
