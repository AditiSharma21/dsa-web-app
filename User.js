const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  premium: { type: Boolean, default: false },
  progress: [
    {
      questionId: String,
      status: { type: String, enum: ['todo','done','revisit'], default: 'todo' }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
