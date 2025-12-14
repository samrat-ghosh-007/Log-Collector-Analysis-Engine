const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
  projectId: String,
  logType: String,
  level: String,
  message: String,
  ip: String,
  endpoint: String,
  userAgent: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Log', LogSchema);
