require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const connectDb = require("./database/connectDb");
const errorHandler = require("./middlewares/errorHandler");
const logRequest = require("./middlewares/logger");
const authRoutes = require("./routes/auth.routes");
const articleRoutes = require("./routes/article.routes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(logRequest);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Blog API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api", articleRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDb();
  app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
};

if (require.main === module) {
  startServer().catch((error) => {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  });
}

module.exports = app;
