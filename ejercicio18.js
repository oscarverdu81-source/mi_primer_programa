// Crear una lista con  5 Numeros. Calcula e imprime la suma de todos los números de la lista.
const numeros = [125, 25.8, 300, 485, 50];
let suma = 0;
for (const numero of numeros) {
    suma += numero;
}
console.log("La suma de todos los números de la lista es:", suma);