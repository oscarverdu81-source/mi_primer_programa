// Ejercicio 12: Crear un programa que reciba un numero del 1 al 7 y devuelva el nombre del día de la semana correspondiente (1 = Lunes, 2 = Martes, ..., 7 = Domingo). Si el número está fuera de rango, debe imprimir "Número fuera de rango".
const prompt = require('prompt-sync')();
var numero = parseInt(prompt("Ingrese un número del 1 al 7: "));
if (numero < 1 || numero > 7) {
    console.log("Número fuera de rango");
} else {
    switch (numero) {
        case 1:
            console.log("Lunes");
            break;
        case 2:
            console.log("Martes");
            break;
        case 3:
            console.log("Miércoles");
            break;
        case 4:
            console.log("Jueves");
            break;
        case 5:
            console.log("Viernes");
            break;
        case 6:
            console.log("Sábado");
            break;
        case 7:
            console.log("Domingo");
            break;
    }
}  
