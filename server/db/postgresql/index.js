const dotenv = require('dotenv');
const { Sequelize } = require('sequelize');

dotenv.config({ path: __dirname + '/../../../.env' });
const sequelize = new Sequelize(process.env.POSTGRE_CONNECT, {
    dialect: 'postgres',
    logging: console.log
});

await sequelize.authenticate()
                .then(() => {
                    console.log('Connection successful!');
                })
                .catch((err) => {
                    console.error('Connection failed:', err);
                });

module.exports = sequelize;