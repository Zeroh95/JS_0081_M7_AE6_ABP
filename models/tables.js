

const Proyecto = require('./proyecto');
const Tarea = require('./tarea');
const Empleado = require('./empleado');

// Relación 1:N (Proyecto - Tareas)
Proyecto.hasMany(Tarea, { as: 'tareas', foreignKey: 'proyectoId', onDelete: 'CASCADE' });
Tarea.belongsTo(Proyecto, { as: 'proyecto', foreignKey: 'proyectoId', targetKey: 'id'});

// Relación N:M (Tareas - Empleados)
Tarea.belongsToMany(Empleado, { through: 'tareasEmpleados', as: 'empleados', foreignKey: 'tareaId'});
Empleado.belongsToMany(Tarea, { through: 'tareasEmpleados', as: 'tareas', foreignKey: 'empleadoId' });

module.exports = {
    Proyecto,
    Tarea,
    Empleado
};