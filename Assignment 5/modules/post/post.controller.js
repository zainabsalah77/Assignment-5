const { sequelize, Post, User, Comment } = require("../../models");

exports.createPost = async (req, res) => {
  try {
    const post = new Post(req.body);
    await post.save();

    res.status(201).json({
      message: "Post created successfully",
      post
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const { userId } = req.body;
    const post = await Post.findByPk(req.params.postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.userId !== Number(userId)) {
      return res.status(403).json({ message: "Only the owner can delete this post" });
    }

    await post.destroy();

    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPostsDetails = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: ["id", "title"],
      include: [
        {
          model: User,
          attributes: ["id", "name"]
        },
        {
          model: Comment,
          attributes: ["id", "content"]
        }
      ]
    });

    res.json({ posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPostsCommentCount = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: [
        "id",
        "title",
        [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentsCount"]
      ],
      include: [
        {
          model: Comment,
          attributes: [],
          required: false
        }
      ],
      group: ["Post.id", "Post.title"]
    });

    res.json({ posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
