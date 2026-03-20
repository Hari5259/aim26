const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Execution = sequelize.define('Execution', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    agentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Agents', // Matches the table name created by Sequelize for Agent
            key: 'id'
        }
    },
    input: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    output: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    logs: {
        type: DataTypes.JSON,
        defaultValue: []
    }
});

module.exports = Execution;
