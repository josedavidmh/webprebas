//fetch('../data/productos.json')
//.then(response => response.json())
//.then(data => {

data=[
{
"id":1,
"nombre":"Laptop Empresarial",
"precio":3500,
"stock":12
},
{
"id":2,
"nombre":"Mouse Inalámbrico",
"precio":80,
"stock":40
},
{
"id":3,
"nombre":"Teclado Mecánico",
"precio":150,
"stock":25
},
{
"id":4,
"nombre":"Monitor 27 pulgadas",
"precio":900,
"stock":10
}
]

let tabla = document.querySelector("#tablaProductos tbody");

data.forEach(producto => {

let fila = `
<tr>
<td>${producto.id}</td>
<td>${producto.nombre}</td>
<td>$${producto.precio}</td>
<td>${producto.stock}</td>
</tr>
`;

tabla.innerHTML += fila;

});

//})
//.catch(error => console.error("Error cargando productos:", error));