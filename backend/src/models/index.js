const Agent = require('./Agent');
const Execution = require('./Execution');

// Associations
Agent.hasMany(Execution, { foreignKey: 'agentId' });
Execution.belongsTo(Agent, { foreignKey: 'agentId' });

module.exports = {
    Agent,
    Execution
};
