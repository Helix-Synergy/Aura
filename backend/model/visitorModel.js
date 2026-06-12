const mongoose = require("mongoose");

const VisitorSchema = new mongoose.Schema({
  count: { type: Number, default: 1000 }
});

const VisitorModel = mongoose.model("Visitor", VisitorSchema);
module.exports = VisitorModel;
