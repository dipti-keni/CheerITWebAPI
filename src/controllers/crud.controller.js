const prisma = require("../prisma/client");
const asyncHandler = require("../utils/asyncHandler");

exports.createOne = (model, schema) =>
  asyncHandler(async (req, res) => {
    const { error, value } = schema.create.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const result = await prisma[model].create({ data: value });
    res.status(201).json(result);
  });

exports.getAll = (model) =>
  asyncHandler(async (req, res) => {
    const data = await prisma[model].findMany();
    res.json(data);
  });

exports.getOne = (model, idField) =>
  asyncHandler(async (req, res) => {
    const record = await prisma[model].findUnique({
      where: { [idField]: req.params.id },
    });

    if (!record) return res.status(404).json({ message: "Record not found" });
    res.json(record);
  });

exports.updateOne = (model, idField, schema) =>
  asyncHandler(async (req, res) => {
    const { error, value } = schema.update.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const updated = await prisma[model].update({
      where: { [idField]: req.params.id },
      data: value,
    });

    res.json(updated);
  });

exports.deleteOne = (model, idField) =>
  asyncHandler(async (req, res) => {
    await prisma[model].delete({
      where: { [idField]: req.params.id },
    });

    res.json({ message: "Deleted successfully" });
  });
