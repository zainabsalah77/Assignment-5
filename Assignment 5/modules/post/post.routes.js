const router = require("express").Router();
const controller = require("./post.controller");

router.post("/", controller.createPost);
router.delete("/:postId", controller.deletePost);
router.get("/details", controller.getPostsDetails);
router.get("/comment-count", controller.getPostsCommentCount);

module.exports = router;
