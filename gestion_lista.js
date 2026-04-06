
var tareas = ["Estudiar JS", "Hacer ejercicio"];


tareas.push("Comprar comida");


console.log("Lista actual:", tareas);


var ultimo = tareas.slice(0, tareas.length - 1);


console.log("Eliminado", ultimo);


console.log("Primer elemento", tareas[0]);

var numeros = [];


for (var i = 0; i < 10; i++) {
    
    numeros.push(Math.floor(Math.random() * 101));
}


var suma = 0;
for (var j = 0; j < numeros.length; j++) {
    suma += numeros[j];
}
console.log("Números:", numeros);
console.log("Suma de elementos:", suma);

