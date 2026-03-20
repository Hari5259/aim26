const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    },
    logging: false
});

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('PostgreSQL Connected (Neon)');
        await sequelize.sync(); // Auto-create tables
    } catch (err) {
        console.error('PostgreSQL Connection Error:', err.message);
        process.exit(1);
    }
};

module.exports = { sequelize, connectDB };
