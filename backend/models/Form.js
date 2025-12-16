const mongoose = require("mongoose");

const FormSchema = new mongoose.Schema({
  title: String,
  fields: Array
});

module.exports = mongoose.model("Form", FormSchema);
