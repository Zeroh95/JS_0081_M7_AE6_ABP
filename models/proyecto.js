

const { DataTypes } = require('sequelize');
const sequelize = require('../db/conexion');

const Proyecto = sequelize.define('proyecto', {
  id: {
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT
  },
  fecha_inicio: {
    type: DataTypes.DATE
  },
  fecha_fin: {
    type: DataTypes.DATE
  }
});

module.exports = Proyecto;