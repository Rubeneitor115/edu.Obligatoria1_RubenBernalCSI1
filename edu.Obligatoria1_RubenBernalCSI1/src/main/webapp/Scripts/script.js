/**
 * Ruben Bernal Ramos, CSI1
 */

function operativa(){
	
	let num1, num2, resultado;
	
	let opcion = prompt("Seleccione una opción. \n1)Suma de dos numeros \n2)Resta de dos numeros \n3) Multiplicacion de dos numeros \n4)Division de dos numeros ");
	
	if(opcion==1){
		alert("Ha seleccionado la opción para sumar dos números enteros");
		num1 = Number(prompt("Introduce el primer número"));
		num2 = Number(prompt("Introduce el segundo número"));
		resultado = num1 + num2;
		alert("El resultado de la operacion es: " + resultado);
	}else if(opcion==2){
		alert("Ha seleccionado la opción para restar dos números enteros");
		num1 = Number(prompt("Introduce el primer número"));
		num2 = Number(prompt("Introduce el segundo número"));
		resultado = num1 - num2;
		alert("El resultado de la operacion es: " + resultado);
	}else if(opcion==3){
		alert("Ha seleccionado la opción para multiplicar dos números enteros");
		num1 = Number(prompt("Introduce el primer número"));
		num2 = Number(prompt("Introduce el segundo número"));
		resultado = num1 * num2;
		alert("El resultado de la operacion es: " + resultado);
	}else if(opcion==4){
		alert("Ha seleccionado la opción para dividir dos números enteros");
		num1 = Number(prompt("Introduce el primer número"));
		num2 = Number(prompt("Introduce el segundo número"));
		resultado = num1 / num2;
		alert("El resultado de la operacion es: " + resultado);
	}else{
		alert("Opción no válida...");
	}
}