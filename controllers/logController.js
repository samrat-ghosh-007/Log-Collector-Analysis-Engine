const Log = require('../models/Log');
const detectBruteForce = require('../services/bruteforceService');
const detectDDoS = require('../services/ddosService');
const detectSQLInjection = require('../services/sqlinjectionService')

exports.ingestLog = async (req, res) => {
  try {
    const log = new Log({
      projectId: req.project.projectId,
      ...req.body
    });

    await log.save();

    const xssResult = await detectXSSAndHandleAlert(log);


    detectBruteForce(log);
    detectDDoS(log);
    detectSQLInjection(log);
    

     if (xssResult?.isXSS) {
      log.logType = 'SECURITY';
      log.level = 'HIGH';
      await log.save();
    }

    res.status(200).json({ message: 'Log stored successfully' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};
