//D. Actividades de transferencia del conocimiento.

//1. Lista de asistencia: Cree un arreglo con los nombres de cinco aprendices. Agregue
//un nuevo nombre al final y elimine el primero. Finalmente, muestre la cantidad total
//de nombres registrados.

let aprendices = ["Marlon", "Deivy", "David", "Yury", "Jose"];
aprendices.push("Felipe"); 
aprendices.shift(); 

console.log("Cantidad total de aprendices registrados:", aprendices.length);
console.log("Lista actual:", aprendices);

//2. Inventario de frutas: Dado el arreglo ["Manzana", "Pera", "Uva"], agregue “Banano”
//al inicio, retire el último elemento y muestre el arreglo final. Luego recórralo
//utilizando for...of.

let inventarioFrutas = ["Manzana", "Pera", "Uva"];
inventarioFrutas.unshift("Banano");
inventarioFrutas.pop();

console.log("Arreglo final:", inventarioFrutas);
console.log("Recorriendo las frutas con for...of:");
for (let fruta of inventarioFrutas) {
    console.log("- " + fruta);
}

//3. Notas de actividades: Cree un arreglo con seis notas numéricas. Recorra el arreglo
//usando for y calcule el promedio (no use funciones externas).
let notas = [3.5, 4.0, 4.5, 3.0, 5.0, 4.2];
let suma = 0;
for (let i = 0; i < notas.length; i++) {
    suma += notas[i]; 
}

let promedio = suma / notas.length;

console.log("Las notas son:", notas);
console.log("La suma total es:", suma);
console.log("El promedio es:", promedio);


//4. Características de un celular: Cree un objeto llamado celular con propiedades:
//marca, modelo, año y estado. Muestre cada propiedad en consola de manera
//individual.
let celular = {
    marca: "Xiaomi",
    modelo: "redmi note 13 pro 5g",
    año: 2023,
    estado: "Nuevo"
};

console.log("Marca:", celular.marca);
console.log("Modelo:", celular.modelo);
console.log("Año:", celular.año);
console.log("Estado:", celular.estado);


//5. Lista de tareas: Cree un arreglo vacío llamado tareas. Agregue tres actividades
//utilizando push(). Luego elimine la última utilizando pop(). Muestre el resultado.

let tareas = [];
tareas.push("Estudiar programación", "Hacer ejercicio", "Limpiar el cuarto");
tareas.pop();

console.log(tareas);

//6. Describiendo un objeto personal: Cree un objeto que represente algo que lleve
//consigo todos los días (ej. audífonos, libreta, termo). Debe tener al menos cuatro
//propiedades. Recorra sus claves y valores usando un ciclo for...of sobre
//Object.entries().

let termo = {
    marca: "Stanley",
    color: "Verde",
    capacidad: "1 Litro",
    material: "Acero"
};

for (let [clave, valor] of Object.entries(termo)) {
    console.log(`${clave}: ${valor}`);
}
//7. Control de edades: Cree un arreglo con edades de cinco personas. Recorra el
//arreglo usando for...of y muestre solo las edades mayores o iguales a 18.

let edades = [15, 22, 17, 35, 18];

for (let edad of edades) {
    if (edad >= 18) {
        console.log(edad);
    }
}

//8. Registro de un libro: Cree un objeto llamado libro con las propiedades: título, autor,
//número de páginas y género. Luego imprima un mensaje descriptivo usando estas
//propiedades, por ejemplo:
//"El libro '___' del autor ___ pertenece al género ___."

let libro = {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    numeroPaginas: 417,
    genero: "Realismo mágico"
};

console.log(`El libro '${libro.titulo}' del autor ${libro.autor} pertenece al género ${libro.genero}.`);

//9. Arreglo de objetos (integración): Cree un arreglo llamado productos que contenga
//tres objetos. Cada objeto debe representar un producto con propiedades como
//nombre, precio y disponibilidad. Recorra el arreglo y muestre solo el nombre de
//cada producto.

let productos = [
    { nombre: "Audífonos Bluetooth", precio: 150000, disponibilidad: true },
    { nombre: "Teclado Mecánico", precio: 220000, disponibilidad: false },
    { nombre: "Mouse Inalámbrico", precio: 80000, disponibilidad: true }
];

for (let producto of productos) {
    console.log(producto.nombre);
}


//10.Clasificación por tipo de estructura: Observe las siguientes situaciones y decida si
//debe usar arreglo u objeto. Justifique con una frase, luego codifique su respuesta
//con un ejemplo.

//a. Lista de colores favoritos.
// Uso ARREGLO: Porque es una colección simple de elementos secuenciales del mismo tipo.
let coloresFavoritos = ["Azul", "Rojo", "Verde"];

//b. Información completa de un estudiante.
//Se usa OBJETO: Porque se necesita agrupar características diferentes mediante claves (nombre, edad, grado) de una misma entidad.
let estudiante = { nombre: "Carlos", edad: 20, carrera: "Sistemas" };

//c. Precios de diferentes camisetas.
//Se usa ARREGLO: Porque es un listado de valores numéricos que representan un mismo concepto.
let preciosCamisetas = [25000, 35000, 45000];

//d. Descripción de un computador portátil.
//Se usa OBJETO: Porque un computador tiene múltiples atributos distintos (marca, RAM, procesador) que lo describen.
let portatil = { marca: "Lenovo", ram: "16GB", procesador: "Ryzen 7" };