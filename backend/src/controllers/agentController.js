const Agent = require('../models/Agent');
const Execution = require('../models/Execution');
const { generateWorkflow } = require('../services/llmService');

const createAgent = async (req, res) => {
    try {
        const { name, prompt, template } = req.body;
        if (!name || !prompt) {
            return res.status(400).json({ error: 'Name and prompt are required' });
        }

        const workflow = await generateWorkflow(prompt);
        
        const newAgent = await Agent.create({ 
            name: name || workflow.name || 'New Agent', 
            prompt, 
            workflow: workflow || {}, 
            template: template || 'Custom' 
        });
        res.status(201).json(newAgent);
    } catch (err) {
        console.error('Create Agent Error:', err);
        res.status(500).json({ error: err.message });
    }
};

const getAgents = async (req, res) => {
    try {
        // Sequelize uses 'findAll' with optional 'order'
        const agents = await Agent.findAll({
            order: [['createdAt', 'DESC']]
        });
        res.json(agents);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const runAgent = async (req, res) => {
    try {
        const { id } = req.params;
        const { input } = req.body;
        
        // Sequelize uses 'findByPk' instead of 'findById'
        const agent = await Agent.findByPk(id);
        if (!agent) return res.status(404).json({ error: 'Agent not found' });

        const logs = (agent.workflow.steps || []).map(step => ({
            step: step.task,
            status: 'completed',
            timestamp: new Date()
        }));

        const output = `Executed workflow for: ${agent.name}. Goal: ${agent.workflow.goal}`;

        // Create execution log
        await Execution.create({ 
            agentId: id, 
            input, 
            output, 
            logs 
        });

        // Increment queries counter
        await agent.increment('queries');

        res.json({ output, logs });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { createAgent, getAgents, runAgent };
