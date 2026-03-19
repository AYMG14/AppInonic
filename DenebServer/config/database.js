const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('Deneb', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;