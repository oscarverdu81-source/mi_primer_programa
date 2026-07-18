// Crea una matriz 2x3 (2 filas, 3 columnas) con numeros que elijas. Imprime cada elemento con su posicion 
let matriz = [
  [1, 2, 3],
  [4, 5, 6]
];

for (let i = 0; i < matriz.length; i++) {
  for (let j = 0; j < matriz[i].length; j++) {
    console.log(`Elemento en posicion [${i}][${j}]: ${matriz[i][j]}`);
  }
}