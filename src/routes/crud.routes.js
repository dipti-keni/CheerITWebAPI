const express = require("express");
const crud = require("../controllers/crud.controller");

module.exports = function (model, idField, validation) {
  const router = express.Router();

  router.post("/", crud.createOne(model, validation));
  router.get("/", crud.getAll(model));
  router.get("/:id", crud.getOne(model, idField));
  router.put("/:id", crud.updateOne(model, idField, validation));
  router.delete("/:id", crud.deleteOne(model, idField));

  return router;
};
