const express = require("express");
const {
  postArticle,
  getAllArticle,
  getArticleById,
  updateArticleById,
  deleteArticleById,
} = require("../controllers/article.controller");
const requireAuth = require("../middlewares/requireAuth");

const router = express.Router();

// All article CRUD endpoints require a valid JWT.
router.use(requireAuth);

router.post("/articles", postArticle);
router.get("/articles", getAllArticle);
router.get("/articles/:id", getArticleById);
router.patch("/articles/:id", updateArticleById);
router.delete("/articles/:id", deleteArticleById);

module.exports = router;
