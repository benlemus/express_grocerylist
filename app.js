const express = require("express");
const app = express();

const ExpressError = require("./errors");
const itemsRoutes = require("./routes/items");

app.use(express.json());

app.use("/items", itemsRoutes);
// HANDLES 404
app.use((req, res, next) => {
  next(new ExpressError("Not Found", 404));
});

// HANDLES GENERIC ERRORS
app.use((err, req, res, next) => {
  let status = err.status;

  return res
    .status(status)
    .json({ error: { message: err.message, status: status } });
});

module.exports = app;
