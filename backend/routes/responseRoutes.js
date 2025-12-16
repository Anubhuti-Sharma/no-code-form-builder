const express = require("express");
const router = express.Router();
const Response = require("../models/Response");

router.post("/", async (req, res) => {
  const response = new Response(req.body);
  await response.save();
  res.json(response);
});

router.get("/", async (req, res) => {
  const responses = await Response.find();
  res.json(responses);
});

module.exports = router;
