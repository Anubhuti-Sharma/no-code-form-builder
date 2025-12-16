const mongoose = require("mongoose");

const ResponseSchema = new mongoose.Schema({
  formId: String,
  answers: Object
});

module.exports = mongoose.model("Response", ResponseSchema);
