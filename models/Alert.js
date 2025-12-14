const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema({
  projectId: String,
  type: String,
  ip: String,
  endpoint: String,
  count: Number,
  severity: String,
  detectedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Alert', AlertSchema);
