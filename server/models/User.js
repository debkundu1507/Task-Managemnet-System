const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  streakCount: { type: Number, default: 0 },
  lastCompletedDate: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
