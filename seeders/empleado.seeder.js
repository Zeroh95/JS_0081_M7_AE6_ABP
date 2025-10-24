

const { Empleado, Tarea } = require('../models/tables');

async function seedEmpleados() {
  const empleados = await Empleado.bulkCreate([
    { nombre: 'Ana Gómez', email: 'ana@example.com' },
    { nombre: 'Luis Torres', email: 'luis@example.com' },
    { nombre: 'María Pérez', email: 'maria@example.com' }
  ]);

  const tareas = await Tarea.findAll();

  // Asignar empleados a tareas (muchos a muchos)
  await tareas[0].addEmpleados([empleados[0], empleados[1]]);
  await tareas[1].addEmpleados([empleados[1]]);
  await tareas[2].addEmpleados([empleados[2]]);

  console.log('Seed: Empleados insertados y asignados a tareas');
}

module.exports = seedEmpleados;