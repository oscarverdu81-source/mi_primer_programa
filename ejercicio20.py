# Crea una matriz 2x3 (2 filas, 3 columnas) con numeros que elijas. Imprime cada elemento con su posicion
matriz = [
    [1, 2, 3],
    [4, 5, 6]
]
for i in range(len(matriz)):
    for j in range(len(matriz[i])):
        print(f"Elemento en posicion ({i}, {j}): {matriz[i][j]}")