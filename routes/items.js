const express = require("express");
const router = new express.Router();
const ExpressError = require("../errors");
const items = require("../fakeDb");

router.get("/", (req, res, next) => {
  try {
    if (!items) {
      throw new ExpressError("List is empty", 404);
    }
    return res.json({ items });
  } catch (e) {
    return next(e);
  }
});

router.post("/", (req, res, next) => {
  try {
    if (!req.body.name) {
      throw new ExpressError("Name is required", 400);
    } else if (!req.body.price) {
      throw new ExpressError("Price is required", 400);
    }
    const newItem = { name: req.body.name, price: req.body.price };
    items.push(newItem);
    return res.status(201).json({ added: newItem });
  } catch (e) {
    return next(e);
  }
});

router.get("/:name", (req, res, next) => {
  try {
    const foundItem = items.find((i) => i.name === req.params.name);
    if (foundItem === undefined) {
      throw new ExpressError("Item not found", 404);
    }

    return res.json(foundItem);
  } catch (e) {
    return next(e);
  }
});

router.patch("/:name", (req, res, next) => {
  try {
    const foundItem = items.find((i) => i.name === req.params.name);
    if (foundItem === undefined) {
      throw new ExpressError("Item not found", 404);
    }
    foundItem.name = req.body.name;
    foundItem.price = req.body.price;
    return res.json({ updated: foundItem });
  } catch (e) {
    return next(e);
  }
});

router.delete("/:name", (req, res, next) => {
  try {
    const foundItem = items.findIndex((i) => i.name === req.params.name);
    if (foundItem === -1) {
      throw new ExpressError("Item not found", 404);
    }
    items.splice(foundItem, 1);
    return res.json({ message: "Deleted" });
  } catch (e) {
    return next(e);
  }
});

module.exports = router;
