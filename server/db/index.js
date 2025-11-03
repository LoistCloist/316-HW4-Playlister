const dotenv = require('dotenv');
dotenv.config({ path: __dirname + '/../../.env' });

const CHOSEN_DB = process.env.DBTYPE;

let CHOSEN_DB_MANAGER;
if (CHOSEN_DB === 'mongodb') {
    CHOSEN_DB_MANAGER = require('./mongodb');
} else if (CHOSEN_DB === 'postgresql') {
    CHOSEN_DB_MANAGER = require('./postgresql');
} else {
    throw new Error(`Invalid database type: ${CHOSEN_DB}`);
}

module.exports = CHOSEN_DB_MANAGER;