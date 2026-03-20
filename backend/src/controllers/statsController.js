const { Agent, Execution } = require('../models');
const { listDocuments } = require('../services/vectorService');

const getStats = async (req, res) => {
    try {
        const totalQuestions = await Execution.count();
        const activeAgents = await Agent.count();
        const docs = await listDocuments();
        const totalDocs = docs.length;

        // Recently queries
        const recentQueries = await Execution.findAll({
            limit: 5,
            order: [['createdAt', 'DESC']],
            include: [{
                model: Agent,
                attributes: ['name']
            }]
        });

        // Mocking avg response time and trends for now as they require complexity to track
        res.json({
            stats: [
                { label: 'Questions Answered', value: totalQuestions.toLocaleString(), change: '+12%', icon: 'MessageSquare', color: 'blue' },
                { label: 'Avg Response Time', value: '< 2s', change: '-40%', icon: 'Clock', color: 'green' },
                { label: 'Knowledge Docs', value: totalDocs.toString(), change: '+23%', icon: 'FileText', color: 'purple' },
                { label: 'Active Agents', value: activeAgents.toString(), change: '+8%', icon: 'Users', color: 'orange' },
            ],
            recentQueries: recentQueries.map(q => ({
                query: q.input,
                time: formatDate(q.createdAt),
                resolved: true
            }))
        });
    } catch (err) {
        console.error('Get Stats Error:', err);
        res.status(500).json({ error: 'Failed to fetch statistics' });
    }
};

function formatDate(date) {
    const now = new Date();
    const diff = now - new Date(date);
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins} min ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} hours ago`;
    return new Date(date).toLocaleDateString();
}

module.exports = { getStats };
