const router = require("express").Router();
const controller = require("./comment.controller");

router.post("/", controller.createBulkComments);
router.patch("/:commentId", controller.updateComment);
router.post("/find-or-create", controller.findOrCreateComment);
router.get("/search", controller.searchComments);
router.get("/newest/:postId", controller.getNewestComments);
router.get("/details/:id", controller.getCommentDetails);

module.exports = router;
