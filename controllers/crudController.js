

const { Proyecto, Tarea, Empleado } = require('../models/tables');

// Crear un proyecto
async function crearProyecto(data) {
  try {
    const proyecto = await Proyecto.create(data);
    return proyecto;
  } catch (error) {
    console.error('Error al crear proyecto:', error.message);
    throw error;
  }
}

// Crear una tarea asociada a un proyecto
async function crearTarea(data, proyectoId) {
  try {
    const proyecto = await Proyecto.findByPk(proyectoId);
    if (!proyecto) throw new Error('Proyecto no encontrado');

    const tarea = await Tarea.create({ ...data, proyectoId });
    return tarea;
  } catch (error) {
    console.error('Error al crear tarea:', error.message);
    throw error;
  }
}

// Asignar empleados a una tarea (muchos a muchos)
async function asignarEmpleadosATarea(tareaId, empleadoIds) {
  try {
    const tarea = await Tarea.findByPk(tareaId);
    if (!tarea) throw new Error('Tarea no encontrada');

    const empleados = await Empleado.findAll({ where: { id: empleadoIds } });
    if (empleados.length === 0) throw new Error('No se encontraron empleados');

    await tarea.addEmpleados(empleados);
    return tarea;
  } catch (error) {
    console.error('Error al asignar empleados:', error.message);
    throw error;
  }
}

// Leer todos los proyectos con sus tareas
async function leerProyectosConTareas() {
  try {
    const proyectos = await Proyecto.findAll({
      include: [
        {
          model: Tarea,
          as: 'tareas',
          include: [
            { model: Empleado, 
              as: 'empleados' }
          ]
        }
      ]
    });
    return proyectos;
  } catch (error) {
    console.error('Error al leer proyectos:', error.message);
    throw error;
  }
}

// Actualizar el estado de una tarea
async function actualizarEstadoTarea(tareaId, nuevoEstado) {
  try {
    const tarea = await Tarea.findByPk(tareaId);
    if (!tarea) throw new Error('Tarea no encontrada');

    await tarea.update({ estado: nuevoEstado });
    return tarea;
  } catch (error) {
    console.error('Error al actualizar tarea:', error.message);
    throw error;
  }
}

// Eliminar un proyecto y sus tareas
async function eliminarProyecto(proyectoId) {
  try {
    const proyecto = await Proyecto.findByPk(proyectoId);
    if (!proyecto) throw new Error('Proyecto no encontrado');

    await proyecto.destroy(); // Gracias a onDelete: 'CASCADE', también elimina tareas asociadas
    return true;
  } catch (error) {
    console.error('Error al eliminar proyecto:', error.message);
    throw error;
  }
}

module.exports = {
  crearProyecto,
  crearTarea,
  asignarEmpleadosATarea,
  leerProyectosConTareas,
  actualizarEstadoTarea,
  eliminarProyecto
};