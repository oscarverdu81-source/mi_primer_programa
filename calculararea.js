// Calcula el area de un rectangulo. Pide la base y la altura al usuario y calcula el area.
const prompt = require('prompt-sync')();
let base = parseFloat(prompt("Ingrese la base del rectangulo: "));
let altura = parseFloat(prompt("Ingrese la altura del rectangulo: "));
let area = base * altura;
console.log(`El area del rectangulo es: ${area}`);
