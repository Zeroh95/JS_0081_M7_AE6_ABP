

const { Proyecto } = require('../models/tables');

async function seedProyectos() {
  await Proyecto.bulkCreate([
    {
      nombre: 'Sistema de Inventario',
      descripcion: 'Proyecto para gestionar el inventario de una tienda',
      fecha_inicio: '2025-01-10',
      fecha_fin: '2025-03-10'
    },
    {
      nombre: 'App Móvil de Ventas',
      descripcion: 'Aplicación móvil para registrar ventas diarias',
      fecha_inicio: '2025-02-01',
      fecha_fin: '2025-05-01'
    }
  ]);
  console.log('Seed: Proyectos insertados');
}

module.exports = seedProyectos;