const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CelestialBody = sequelize.define('CelestialBody', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  type: {
    type: DataTypes.ENUM('Sistema', 'Estrella', 'Planeta', 'Asteroide', 'Cometa', 'Sin identificar'),
    allowNull: false
  },
  nature: {
    type: DataTypes.ENUM('Gas', 'Líquido', 'Sólido', 'Rocoso'),
    allowNull: false
  },
  size: {
    type: DataTypes.STRING,
    allowNull: false
  },
  distanceFromEarth: {
    type: DataTypes.STRING,
    allowNull: false
  },
  rotationTime: {
    type: DataTypes.STRING,  // Guardará el tiempo de rotación (en horas o días según corresponda)
    allowNull: true
  },
  translationTime: {
    type: DataTypes.STRING,  // Guardará el tiempo de traslación (en días o años según corresponda)
    allowNull: true
  },
  dominantElement: {
    type: DataTypes.ENUM('Hidrógeno', 'Helio', 'Oxígeno', 'Carbono', 'Neón', 'Magnesio', 'Silicio', 'Hierro'),
    allowNull: true
  },
  systemId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'Systems',
      key: 'id'
    }
  },
}, {
  timestamps: false 
});

module.exports = CelestialBody;
