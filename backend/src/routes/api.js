const express = require('express');
const router = express.Router();
const multer = require('multer');
const { createAgent, getAgents, runAgent } = require('../controllers/agentController');
const { uploadDocument, queryKnowledge, getDocuments } = require('../controllers/knowledgeController');
const { getStats } = require('../controllers/statsController');

const upload = multer({ dest: 'uploads/' });

// Stats Routes
router.get('/stats', getStats);

// Agent Routes
router.post('/agents', createAgent);
router.get('/agents', getAgents);
router.post('/agents/:id/run', runAgent);

// Knowledge Base Routes
router.get('/knowledge', getDocuments);
router.post('/knowledge/upload', upload.single('file'), uploadDocument);
router.post('/knowledge/query', queryKnowledge);

module.exports = router;
