# Programa que para pedir numeros al usuario y sumarlos hasta que el usuario ingrese 0, en ese momento se debe mostrar la suma total de los números ingresados.
suma = 0
while True:
    numero = int(input("Ingrese un número (0 para terminar): "))
    if numero == 0:
        break
    suma += numero
print("La suma total de los números ingresados es:", suma)  