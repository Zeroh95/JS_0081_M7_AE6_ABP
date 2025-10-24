

const { DataTypes } = require('sequelize');
const sequelize = require('../db/conexion');

const Tarea = sequelize.define('tarea', {
  id: {
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT
  },
  estado: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isIn: [['pendiente', 'en progreso', 'completada']]
    }
  },
  fecha_vencimiento: {
    type: DataTypes.DATE
  }
});

module.exports = Tarea;