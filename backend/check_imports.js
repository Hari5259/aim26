const fs = require('fs');
const path = require('path');

const modules = [
    'express',
    'cors',
    'dotenv',
    'sequelize',
    'pg',
    '@langchain/ollama',
    '@langchain/core/prompts',
    'chromadb',
    '@langchain/textsplitters',
    'pdf-parse',
    'mammoth',
    'multer'
];

console.log('--- Import Verification ---');
modules.forEach(m => {
    try {
        require(m);
        console.log(`✅ ${m} - OK`);
    } catch (err) {
        console.log(`❌ ${m} - FAILED: ${err.message}`);
    }
});
console.log('--- Done ---');
