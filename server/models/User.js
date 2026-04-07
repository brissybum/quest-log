const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, default: "Hero" },
  streak: { type: Number, default: 0 },
  lastCompletedDate: { type: String, default: "" }, // Format: YYYY-MM-DD
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 }
});

module.exports = mongoose.model('User', UserSchema);