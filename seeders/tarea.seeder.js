

const { Tarea, Proyecto } = require('../models/tables');

async function seedTareas() {
  const proyectos = await Proyecto.findAll();

  await Tarea.bulkCreate([
    {
      titulo: 'Diseñar base de datos',
      descripcion: 'Crear modelo relacional y diagramas',
      estado: 'pendiente',
      fecha_vencimiento: '2025-02-01',
      proyectoId: proyectos[0].id
    },
    {
      titulo: 'Configurar servidor',
      descripcion: 'Instalar dependencias y configurar ambiente',
      estado: 'en progreso',
      fecha_vencimiento: '2025-02-15',
      proyectoId: proyectos[0].id
    },
    {
      titulo: 'Diseñar interfaz móvil',
      descripcion: 'Pantallas principales y navegación',
      estado: 'pendiente',
      fecha_vencimiento: '2025-03-05',
      proyectoId: proyectos[1].id
    }
  ]);
  console.log('Seed: Tareas insertadas');
}

module.exports = seedTareas;