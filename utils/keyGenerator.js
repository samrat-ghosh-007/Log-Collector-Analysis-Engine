const crypto = require('crypto');

exports.generateApiKey = () =>
  crypto.randomBytes(32).toString('hex');

exports.generateProjectId = () =>
  crypto.randomBytes(12).toString('hex');
