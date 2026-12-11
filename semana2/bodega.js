const bodega = [
    { producto: "Arroz 1kg", precio: 4.50, stock: 12, categoria: "abarrotes" },
    { producto: "Azúcar 1kg", precio: 3.80, stock: 3, categoria: "abarrotes" },
    { producto: "Aceite 1L", precio: 12.50, stock: 8, categoria: "abarrotes" },
    { producto: "Leche 1L", precio: 5.20, stock: 2, categoria: "lácteos" },
    { producto: "Pan", precio: 0.50, stock: 20, categoria: "panadería" },
    { producto: "Queso 500g", precio: 18.00, stock: 4, categoria: "lácteos" }
];

var total = 0;
var producto_menor = "";
var precio = 99999999999;
for (var i = 0; i < bodega.length; i++) {
    total += bodega[i].precio * bodega[i].stock;

    if (bodega[i].precio < precio) {
        precio = bodega[i].precio;
        producto_menor = bodega[i].producto;
    }
}

console.log("El valor total de la bodega es: $" + total);
console.log("El producto con el precio menor es: " + producto_menor);