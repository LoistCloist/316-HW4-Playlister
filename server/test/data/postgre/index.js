const dotenv = require('dotenv').config({ path: __dirname + '/../../../.env' });
const { Sequelize } = require('sequelize');

// Initialize Sequelize connection
const sequelize = new Sequelize(process.env.POSTGRE_CONNECT, {
    dialect: 'postgres',
    logging: console.log
});

// Initialize models
const User = require('../../../models/postgre/user-model')(sequelize);
const Playlist = require('../../../models/postgre/playlist-model')(sequelize);

async function clearTable() {
    try {
        await Playlist.destroy({ truncate: true, cascade: true });
        await User.destroy({ truncate: true, cascade: true });
        console.log('Tables successfully cleared');
    }
    catch (err) {
        console.error('Error clearing table:', err);
    }
}

async function fillTable(testData) {
    try {
        // Insert Users first
        for (const userData of testData.users) {
            await User.create({
                firstName: userData.firstName,
                lastName: userData.lastName,
                email: userData.email,
                passwordHash: userData.passwordHash,
                playlists: userData.playlists // Store as JSON
            });
        }
        console.log('Users filled');

        // Insert Playlists second
        for (const playlistData of testData.playlists) {
            await Playlist.create({
                name: playlistData.name,
                ownerEmail: playlistData.ownerEmail,
                songs: playlistData.songs // Store as JSON
            });
        }
        console.log('Playlists filled');
    }
    catch (err) {
        console.error('Error filling table:', err);
    }
}

async function resetPostgre() {
    const testData = require("../example-db-data.json");
    
    console.log("Resetting the PostgreSQL DB");
    
    await sequelize.sync({ alter: true });
    
    await clearTable();
    
    await fillTable(testData);
    
    console.log("PostgreSQL database reset complete");
}

// Main execution
(async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection successful!');
        await resetPostgre();
        await sequelize.close();
        process.exit(0);
    } catch (err) {
        console.error('Connection failed:', err);
        process.exit(1);
    }
})();
