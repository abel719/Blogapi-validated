const Joi = require("joi");
const mongoose = require("mongoose");
const Article = require("../models/article.model");
const User = require("../models/user.model");

const createArticleSchema = Joi.object({
  title: Joi.string().trim().min(5).required(),
  content: Joi.string().min(20).required(),
});

const updateArticleSchema = Joi.object({
  title: Joi.string().trim().min(5),
  content: Joi.string().min(20),
}).min(1);

const postArticle = async (req, res, next) => {
  try {
    const { error, value } = createArticleSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(401).json({ message: "User account no longer exists" });
    }

    const article = await Article.create({
      ...value,
      userId: user._id,
      author: user.name,
    });

    return res.status(201).json({ message: "Article created", data: article });
  } catch (error) {
    return next(error);
  }
};

const getAllArticle = async (req, res, next) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 10, 1), 100);
    const articles = await Article.find({})
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    return res.status(200).json({
      message: "Articles fetched",
      page,
      limit,
      data: articles,
    });
  } catch (error) {
    return next(error);
  }
};

const getArticleById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid article ID" });
    }

    const article = await Article.findById(req.params.id).populate("userId", "name email");
    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    return res.status(200).json({ message: "Article found", data: article });
  } catch (error) {
    return next(error);
  }
};

const updateArticleById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid article ID" });
    }

    const { error, value } = updateArticleSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

  
    const updatedArticle = await Article.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      { $set: value },
      { new: true, runValidators: true }
    );

    if (!updatedArticle) {
      const articleExists = await Article.exists({ _id: req.params.id });
      if (!articleExists) {
        return res.status(404).json({ message: "Article not found" });
      }
      return res.status(403).json({ message: "You can only edit your own articles" });
    }

    return res.status(200).json({ message: "Article updated", data: updatedArticle });
  } catch (error) {
    return next(error);
  }
};

const deleteArticleById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid article ID" });
    }

    const deletedArticle = await Article.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!deletedArticle) {
      const articleExists = await Article.exists({ _id: req.params.id });
      if (!articleExists) {
        return res.status(404).json({ message: "Article not found" });
      }
      return res.status(403).json({ message: "You can only delete your own articles" });
    }

    return res.status(200).json({ message: "Article deleted", data: deletedArticle });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  postArticle,
  getAllArticle,
  getArticleById,
  updateArticleById,
  deleteArticleById,
};
