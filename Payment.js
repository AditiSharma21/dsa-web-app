const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  provider: String,
  providerPaymentId: String,
  amount: Number,
  currency: { type: String, default: 'INR' },
  status: String
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
