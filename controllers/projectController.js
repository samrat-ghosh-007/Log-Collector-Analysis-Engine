const Project = require('../models/Project');
const { generateApiKey, generateProjectId } = require('../utils/keyGenerator');

exports.createProject = async (req, res) => {
  try {
    const project = new Project({
      name: req.body.name,
      projectId: generateProjectId(),
      apiKey: generateApiKey()
    });

    await project.save();

    res.status(201).json({
      projectId: project.projectId,
      apiKey: project.apiKey
    });
  } catch {
    res.status(500).json({ message: 'Project creation failed' });
  }
};
