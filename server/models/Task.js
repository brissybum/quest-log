const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  text: { type: String, required: true },
  isCompleted: { type: Boolean, default: false },
  // We store the date as a string (YYYY-MM-DD) for easy daily resets
  date: { type: String, required: true }, 
  userId: { type: String, default: "guest-user" } // Placeholder for now
});

module.exports = mongoose.model('Task', TaskSchema);