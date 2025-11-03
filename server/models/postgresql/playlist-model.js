const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Playlist = sequelize.define('Playlist', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        ownerEmail: {
            type: DataTypes.STRING,
            allowNull: false
        },
        songs: {
            type: DataTypes.JSONB,
            allowNull: false
        }
    }, {
        tableName: 'Playlists',
        timestamps: true
    });
    
    return Playlist;
};