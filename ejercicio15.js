// Programa que para pedir numeros al usuario y sumarlos hasta que el usuario ingrese 0, en ese momento se debe mostrar la suma total de los números ingresados.
const prompt = require('prompt-sync')();
let suma = 0;
while (true) {
    let numero = parseInt(prompt("Ingrese un número (0 para terminar): "));
    if (numero === 0) {
        break;
    }
    suma += numero;
}
console.log("La suma total de los números ingresados es:", suma);