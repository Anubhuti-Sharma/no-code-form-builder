const express = require("express");
const router = express.Router();
const Form = require("../models/Form");

router.post("/", async (req, res) => {
  const form = new Form(req.body);
  await form.save();
  res.json(form);
});

router.get("/", async (req, res) => {
  const forms = await Form.find();
  res.json(forms);
});

module.exports = router;
