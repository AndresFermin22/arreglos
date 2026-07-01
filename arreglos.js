//a. Manipulación de arreglos

let verduras = ["lechuga", "tomate", "pepino", "zanahoria"];

verduras.push("pimiento");

verduras.pop(verduras);

verduras.unshift("espinaca");

verduras.shift(verduras);

console.log(verduras);

verduras.length;

console.log("El tamaño es: " + verduras.length);


//b. Recorridos del Arreglo

for (let i = 0; i < verduras.length; i++) {
  console.log(verduras[i]);
} 



for (verdura of verduras) {
  console.log(verdura);
}

//i. El for clasico es bueno ya que permite tener un control total sobre lo que requiero recorrer, mientras que el for of es más sencillo y rápido de escribir, pero no permite tener un control total sobre lo que se recorre.

//C. Construccion y lectura de objetos

let moto = {
  marca: "susuki",
  modelo: "V-strom 160",
  color: "negra",
  año: "2026"
}
console.log(moto.marca)
console.log(moto.modelo)
console.log(moto.color)
console.log(moto.año)

//i. ¿Por qué un objeto representa mejor a ese elemento que un arreglo?: Lo representa mejor porque un objeto permite almacenar información más detallada y estructurada sobre un elemento, mientras que un arreglo solo almacena una lista de valores sin asociarlos a propiedades específicas.

//d. arreglos de objetos



let shawarma = {
  nombre: "shawarma",
  precio: 20000,
  modelo: "pollo"
}

let celular = {
  nombre: "celular",
  precio: 1500000,
  modelo: "Samsung Galaxy S23"
}

let motoG = {
  nombre: "moto",
  precio: 14500000,
  modelo: "Gixxer 150"
} 

let inventario = [shawarma, celular, motoG];

for (let inv of inventario) {
  console.log("Nombre: " + inv.nombre);
  console.log("Precio: " + inv.precio);
  console.log("Modelo: " + inv.modelo);
}