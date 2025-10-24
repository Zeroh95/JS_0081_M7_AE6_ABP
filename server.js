

const sequelize = require('./db/conexion');
const seedProyectos = require('./seeders/proyecto.seeder');
const seedTareas = require('./seeders/tarea.seeder');
const seedEmpleados = require('./seeders/empleado.seeder');
const { crearProyecto, crearTarea, asignarEmpleadosATarea, leerProyectosConTareas, actualizarEstadoTarea, eliminarProyecto } = require('./controllers/crudController');

(async () => {
  try {
    // Sincronizar la base de datos
    await sequelize.sync({ force: true });
    console.log('Base de datos sincronizada');

    // Ejecutar seeders
    await seedProyectos();
    await seedTareas();
    await seedEmpleados();
    console.log('Seeders ejecutados');

    // --- EJEMPLOS CRUD ---

    // Crear un nuevo proyecto
    const nuevoProyecto = await crearProyecto({
      nombre: 'Proyecto Extra',
      descripcion: 'Proyecto adicional de prueba',
      fecha_inicio: new Date(),
      fecha_fin: new Date('2025-12-31')
    });
    console.log('Proyecto creado:', nuevoProyecto.nombre);

    // Crear una tarea en el proyecto creado
    const nuevaTarea = await crearTarea(
      { titulo: 'Revisar documentación', descripcion: 'Revisar todos los documentos', estado: 'pendiente', fecha_vencimiento: new Date('2025-11-30') },
      nuevoProyecto.id
    );
    console.log('Tarea creada:', nuevaTarea.titulo);

    // Asignar empleados a la tarea
    await asignarEmpleadosATarea(nuevaTarea.id, [1, 2]);
    console.log('Empleados asignados a tarea');

    // Leer todos los proyectos con tareas
    const proyectos = await leerProyectosConTareas();
    console.log('Proyectos y tareas:', JSON.stringify(proyectos, null, 2));

    // Actualizar el estado de una tarea
    const tareaActualizada = await actualizarEstadoTarea(nuevaTarea.id, 'en progreso');
    console.log('Tarea actualizada:', tareaActualizada.estado);

    // Eliminar un proyecto
    await eliminarProyecto(nuevoProyecto.id);
    console.log('Proyecto eliminado');

    process.exit(0);
  } catch (error) {
    console.error('Error en operaciones CRUD:', error);
    process.exit(1);
  }
})();