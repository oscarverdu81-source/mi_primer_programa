#Programa que pida un numero y diga si es par o impar
numero = int(input("Ingrese un numero: "))
if numero % 2 == 0:
    print(f"El numero {numero} es par")
else:
    print(f"El numero {numero} es impar")  