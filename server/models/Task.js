const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  priority: { 
    type: String, 
    enum: ["High", "Medium", "Low"],
    default: "Low"
  },
  status: {
    type: String,
    enum: ["Pending", "Completed"],
    default: "Pending"
  }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);