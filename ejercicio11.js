// Dado un numero del 1 al 10 imprime si es "pequeño" (1-3), "mediano" (4-7) o "grande" (8-10)
const prompt = require('prompt-sync')();
var numero = parseInt(prompt("Ingrese un número del 1 al 10: "));
if (numero < 1 || numero > 10) {
    console.log("Número fuera de rango");
} else if (1 <= numero && numero <= 3) {
    console.log("pequeño");
} else if (4 <= numero && numero <= 7) {
    console.log("mediano");
} else {
    console.log("grande");
}