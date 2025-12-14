const Project = require('../models/Project');

module.exports = async (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  const projectId = req.body.projectId;

  if (!apiKey || !projectId) {
    return res.status(401).json({ message: 'Missing API Key or Project ID' });
  }

  const project = await Project.findOne({ apiKey, projectId });
  if (!project) {
    return res.status(403).json({ message: 'Invalid credentials' });
  }

  req.project = project;
  next();
};
