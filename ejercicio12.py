# ejercicio match case, crear un programa que reciba un número del 1 al 7 y devuelva el día de la semana correspondiente.
numero = int(input("Ingrese un número del 1 al 7: "))
match numero:
    case 1:
        print("Lunes")
    case 2:
        print("Martes")
    case 3:
        print("Miércoles")  
    case 4:
        print("Jueves")
    case 5:
        print("Viernes")
    case 6:
        print("Sábado")
    case 7:
        print("Domingo")
    case _:
        print("Número inválido. Por favor ingrese un número del 1 al 7.")   