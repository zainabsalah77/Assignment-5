const { Op } = require("sequelize");
const { Comment, User, Post } = require("../../models");

exports.createBulkComments = async (req, res) => {
  try {
    const comments = Array.isArray(req.body) ? req.body : req.body.comments;

    if (!Array.isArray(comments) || comments.length === 0) {
      return res.status(400).json({ message: "Send an array of comments" });
    }

    const createdComments = await Comment.bulkCreate(comments);

    res.status(201).json({
      message: "Comments created successfully",
      comments: createdComments
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateComment = async (req, res) => {
  try {
    const { userId, content } = req.body;

    const comment = await Comment.findByPk(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.userId !== Number(userId)) {
      return res.status(403).json({ message: "Only the owner can update this comment" });
    }

    comment.content = content;
    await comment.save();

    res.json({
      message: "Comment updated successfully",
      comment
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.findOrCreateComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    const [comment, created] = await Comment.findOrCreate({
      where: { postId, userId, content },
      defaults: { postId, userId, content }
    });

    res.status(created ? 201 : 200).json({
      message: created ? "Comment created successfully" : "Comment already exists",
      created,
      comment
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    const result = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`
        }
      }
    });

    res.json({
      count: result.count,
      comments: result.rows
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getNewestComments = async (req, res) => {
  try {
    const comments = await Comment.findAll({
      where: { postId: req.params.postId },
      order: [["createdAt", "DESC"]],
      limit: 3
    });

    res.json({ comments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCommentDetails = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id, {
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"]
        },
        {
          model: Post,
          attributes: ["id", "title", "content"]
        }
      ]
    });

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    res.json({ comment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
