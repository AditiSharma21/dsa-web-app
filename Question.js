const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  qid: { type: String, required: true, unique: true },
  title: String,
  difficulty: String,
  tags: [String],
  description: String,
  sampleInput: String,
  sampleOutput: String,
  premium: { type: Boolean, default: false }
});

questionSchema.index({ title: "text", description: "text", tags: "text" });

module.exports = mongoose.model('Question', questionSchema);
