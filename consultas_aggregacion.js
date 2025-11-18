// Consultas de agregación para la colección 'productos'
// Ejecutar en mongosh con:
//   load('consultas_aggregacion.js')

use('tienda_online');

// -----------------------------
// 1. Promedio de precio por categoría
// -----------------------------
print("\n*** Promedio de precio por categoría ***");
db.productos.aggregate([
  {
    $group: {
      _id: "$categoria",
      promedioPrecio: { $avg: "$precio" },
      totalProductos: { $sum: 1 }
    }
  }
]).forEach(doc => printjson(doc));

// -----------------------------
// 2. Stock total por marca
// -----------------------------
print("\n*** Stock total por marca ***");
db.productos.aggregate([
  {
    $group: {
      _id: "$marca",
      stockTotal: { $sum: "$stock" }
    }
  }
]).forEach(doc => printjson(doc));

// -----------------------------
// 3. Cantidad de productos activos vs inactivos
// -----------------------------
print("\n*** Cantidad de productos activos vs inactivos ***");
db.productos.aggregate([
  {
    $group: {
      _id: "$activo",
      cantidad: { $sum: 1 }
    }
  }
]).forEach(doc => printjson(doc));

print("\nConsultas de agregación finalizadas.");
