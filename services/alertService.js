const Alert = require('../models/Alert');

exports.generateAlert = async (log, type, count) => {
  const recentAlert = await Alert.findOne({
    projectId: log.projectId,
    type,
    ip: log.ip,
    detectedAt: { $gte: new Date(Date.now() - 60 * 1000) }
  });

  if (recentAlert) return;

  await Alert.create({
    projectId: log.projectId,
    type,
    ip: log.ip,
    endpoint: log.endpoint,
    count,
    severity: 'HIGH'
  });
};
