const Log = require('../models/Log');
const Alert = require('../models/Alert');

module.exports = async function detectBruteForce(log) {
  if (log.logType !== 'AUTH' || !['WARN', 'ERROR'].includes(log.level)) return;

  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

  const failedAttempts = await Log.countDocuments({
    projectId: log.projectId,
    ip: log.ip,
    endpoint: log.endpoint,
    logType: 'AUTH',
    level: { $in: ['WARN', 'ERROR'] },
    timestamp: { $gte: fiveMinutesAgo }
  });

  if (failedAttempts >= 5) {
    const existingAlert = await Alert.findOne({
      projectId: log.projectId,
      ip: log.ip,
      type: 'BRUTE_FORCE',
      detectedAt: { $gte: fiveMinutesAgo }
    });

    if (!existingAlert) {
      await Alert.create({
        projectId: log.projectId,
        type: 'BRUTE_FORCE',
        ip: log.ip,
        endpoint: log.endpoint,
        count: failedAttempts,
        severity: 'HIGH'
      });
    }
  }
};
