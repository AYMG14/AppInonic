const sequelize = require('../config/database');
const CelestialBody = require('./celestialBody');
const System = require('./system');

System.hasMany(CelestialBody, { as: 'celestialBodies', foreignKey: 'systemId' });
CelestialBody.belongsTo(System, { as: 'system', foreignKey: 'systemId' });

module.exports = {
  CelestialBody,
  System,
  sequelize
};
