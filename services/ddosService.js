const Log = require('../models/Log');
const { generateAlert } = require('./alertService');

module.exports = async function detectDDoS(log) {
  const oneMinuteAgo = new Date(Date.now() - 60 * 1000);

  const ipCount = await Log.countDocuments({
    projectId: log.projectId,
    ip: log.ip,
    timestamp: { $gte: oneMinuteAgo }
  });

  if (ipCount >= 100) {
    await generateAlert(log, 'DDOS_IP_FLOOD', ipCount);
  }

  const endpointCount = await Log.countDocuments({
    projectId: log.projectId,
    endpoint: log.endpoint,
    timestamp: { $gte: oneMinuteAgo }
  });

  if (endpointCount >= 500) {
    await generateAlert(log, 'DDOS_ENDPOINT_FLOOD', endpointCount);
  }
};
