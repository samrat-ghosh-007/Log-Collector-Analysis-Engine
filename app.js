const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();

const projectRoutes = require('./routes/projectRoutes');
const logRoutes = require('./routes/logRoutes');

const app = express();
app.use(express.json());

connectDB();

app.use('/api/projects', projectRoutes);
app.use('/api/logs', logRoutes);

module.exports = app;
