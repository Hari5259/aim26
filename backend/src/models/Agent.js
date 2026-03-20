const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Agent = sequelize.define('Agent', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    prompt: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    workflow: {
        type: DataTypes.JSON,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: 'active'
    },
    template: {
        type: DataTypes.STRING,
        defaultValue: 'Custom'
    },
    queries: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
});

module.exports = Agent;
