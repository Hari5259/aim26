const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

console.log('--- Sequelize Init Test ---');
console.log('DATABASE_URL present:', !!process.env.DATABASE_URL);

try {
    const sequelize = new Sequelize(process.env.DATABASE_URL, {
        dialect: 'postgres',
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false
            }
        },
        logging: console.log
    });
    console.log('✅ Sequelize instance created successfully.');
} catch (err) {
    console.error('❌ Sequelize Init Failed:', err.message);
    process.exit(1);
}
