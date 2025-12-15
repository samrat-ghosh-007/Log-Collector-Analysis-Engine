const Alert = require('../models/Alert');

const xssPatterns = [
  /<script[\s\S]*?>/gi,
  /<\/script>/gi,
  /javascript:/gi,
  /on\w+\s*=/gi,      
  /<img[\s\S]*?>/gi,
  /<iframe[\s\S]*?>/gi,
  /<svg[\s\S]*?>/gi,
  /document\.cookie/gi,
  /window\.location/gi,
  /eval\s*\(/gi,
  /alert\s*\(/gi,
  /base64,/gi
];

async function detectXSSAndHandleAlert(logData) {
  const scanTarget = JSON.stringify({
    message: logData.message,
    endpoint: logData.endpoint,
    userAgent: logData.userAgent
  });

  let matchedIndicators = [];

  xssPatterns.forEach(pattern => {
    if (pattern.test(scanTarget)) {
      matchedIndicators.push(pattern.toString());
    }
  });

  if (matchedIndicators.length === 0) {
    return {
      isXSS: false
    };
  }

 
const severity = matchedIndicators.length > 3 ? 'CRITICAL' : 'HIGH';

  const existingAlert = await Alert.findOne({
    projectId: logData.projectId,
    type: 'XSS',
    ip: logData.ip,
    endpoint: logData.endpoint
  });

  if (existingAlert) {
    existingAlert.count += 1;
    existingAlert.detectedAt = new Date();
    await existingAlert.save();
  } else {
    await Alert.create({
      projectId: logData.projectId,
      type: 'XSS',
      ip: logData.ip,
      endpoint: logData.endpoint,
      count: 1,
      severity
    });
  }

  return {
    isXSS: true,
    severity,
    indicators: matchedIndicators
  };
}

module.exports = {
  detectXSSAndHandleAlert
};
