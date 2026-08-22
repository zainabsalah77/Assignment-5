const router = require("express").Router();
const controller = require("./user.controller");

router.post("/signup", controller.signup);
router.put("/:id", controller.createOrUpdateUser);
router.get("/by-email", controller.getUserByEmail);
router.get("/:id", controller.getUserById);

module.exports = router;
