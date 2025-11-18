// Script de inserción de datos para la colección 'productos'
// Ejecutar en mongosh con:
//   load('insercion_productos.js')

use('tienda_online');

for (let i = 1; i <= 120; i++) {
  db.productos.insertOne({
    codigo: "P" + i,
    nombre: "Producto " + i,
    categoria: i % 3 === 0 ? "Electrónica" : (i % 3 === 1 ? "Hogar" : "Ropa"),
    precio: 50000 + (i * 1000),
    stock: Math.floor(Math.random() * 50) + 1,
    marca: i % 2 === 0 ? "Marca A" : "Marca B",
    tags: i % 2 === 0 ? ["oferta", "popular"] : ["nuevo"],
    activo: i % 10 !== 0,
    rating: parseFloat((Math.random() * 5).toFixed(1)),
    fecha_creacion: new Date()
  });
}

print("Documentos en la colección 'productos':", db.productos.countDocuments());
