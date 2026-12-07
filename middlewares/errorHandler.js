const errorHandler = (err, req, res, next) => {
  console.error(err.stack || err.message || err);

  if (res.headersSent) {
    return next(err);
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid resource ID" });
  }

  return res.status(err.status || 500).json({
    message: err.status ? err.message : "Internal server error",
  });
};

module.exports = errorHandler;
