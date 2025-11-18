// Consultas CRUD para la colección 'productos'
// Ejecutar en mongosh con:
//   load('consultas_crud.js')

use('tienda_online');

// -----------------------------
// CREATE
// -----------------------------

// Inserción de un producto adicional de ejemplo
db.productos.insertOne({
  codigo: "PX01",
  nombre: "Audífonos Bluetooth Gamer",
  categoria: "Electrónica",
  precio: 250000,
  stock: 15,
  marca: "GamerX",
  tags: ["gaming", "audio"],
  activo: true,
  rating: 4.5,
  fecha_creacion: new Date()
});

// -----------------------------
// READ
// -----------------------------

// Todos los productos
print("\n*** Todos los productos ***");
db.productos.find().forEach(doc => printjson(doc));

// Productos de la categoría Electrónica
print("\n*** Productos de Electrónica ***");
db.productos.find({ categoria: "Electrónica" }).forEach(doc => printjson(doc));

// Productos con precio mayor a 200000
print("\n*** Productos con precio > 200000 ***");
db.productos.find({ precio: { $gt: 200000 } }).forEach(doc => printjson(doc));

// Consulta AND: Electrónica y precio < 150000
print("\n*** Electrónica con precio < 150000 ***");
db.productos.find({
  categoria: "Electrónica",
  precio: { $lt: 150000 }
}).forEach(doc => printjson(doc));

// Consulta OR: poco stock (< 10) o inactivos
print("\n*** Productos con poco stock (<10) o inactivos ***");
db.productos.find({
  $or: [
    { stock: { $lt: 10 } },
    { activo: false }
  ]
}).forEach(doc => printjson(doc));

// -----------------------------
// UPDATE
// -----------------------------

// Actualizar el precio de un producto específico
print("\n*** UpdateOne: cambiar precio de P1 ***");
db.productos.updateOne(
  { codigo: "P1" },
  { $set: { precio: 199999 } }
);

// Aumentar el stock en 10 unidades para todos los productos de Hogar
print("\n*** UpdateMany: aumentar stock de categoría Hogar ***");
db.productos.updateMany(
  { categoria: "Hogar" },
  { $inc: { stock: 10 } }
);

// -----------------------------
// DELETE
// -----------------------------

// Eliminar el producto PX01
print("\n*** DeleteOne: eliminar PX01 ***");
db.productos.deleteOne({ codigo: "PX01" });

// Eliminar todos los productos inactivos
print("\n*** DeleteMany: eliminar productos inactivos ***");
db.productos.deleteMany({ activo: false });

print("\nOperaciones CRUD finalizadas.");
