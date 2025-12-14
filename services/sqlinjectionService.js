const Alert = require('../models/Alert');

const SQLI_PATTERNS = [
  // Classic injections
  /(\bor\b|\band\b)\s+['"]?\d+=\d+/i,
  /union\s+select/i,
  /select\s+.*\s+from/i,
  /drop\s+table/i,
  /insert\s+into/i,
  /delete\s+from/i,
  /update\s+set/i,

  // Comment & control characters
  /--/,
  /;/,
  /\/\*/,
  /\*\//,

  // SQL error messages (logs)
  /sql syntax/i,
  /mysql/i,
  /psql/i,
  /postgresql/i,
  /ora-\d+/i,
  /sqlite/i
];

module.exports = async function detectSQLInjection(log) {
  if (!log.message) return;

  const isSQLi = SQLI_PATTERNS.some(pattern =>
    pattern.test(log.message)
  );

  if (!isSQLi) return;

  const recentAlert = await Alert.findOne({
    projectId: log.projectId,
    type: 'SQL_INJECTION',
    ip: log.ip,
    detectedAt: { $gte: new Date(Date.now() - 5 * 60 * 1000) }
  });

  if (recentAlert) return;

  await Alert.create({
    projectId: log.projectId,
    type: 'SQL_INJECTION',
    ip: log.ip,
    endpoint: log.endpoint,
    count: 1,
    severity: 'HIGH'
  });

  console.log(`🚨 SQL Injection attempt detected from ${log.ip}`);
};
