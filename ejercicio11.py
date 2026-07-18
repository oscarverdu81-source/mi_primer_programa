# Dado un numero del 1 al 10 imprime si es "pequeño" (1-3), "mediano" (4-7) o "grande" (8-10)
numero = int(input("Ingrese un número del 1 al 10: "))
if numero < 1 or numero > 10:
     print("Número fuera de rango")
elif numero >= 1 and numero <= 3:
     print("pequeño")
elif numero >= 4 and numero <= 7:
     print("mediano")
elif numero >= 8 and numero <= 10:
     print("grande") 