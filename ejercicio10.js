//programa que pida un numero y diga si es par o impar
const prompt = require('prompt-sync')();
let numero = parseInt(prompt("Ingrese un numero: "));
if (numero % 2 === 0) {
    console.log(`El numero ${numero} es par`);
} else {
    console.log(`El numero ${numero} es impar`);
}