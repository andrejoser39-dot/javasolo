// pedimos al usuario que ingrese las notas
let nota_1 = parseFloat(prompt("Ingrese la primera nota"));
let nota_2 = parseFloat(prompt("Ingrese la segunda nota"));
let nota_3 = parseFloat(prompt("Ingrese la tercera nota"));
// realizamos la operacion
let promedio = (nota_1 + nota_2 + nota_3) / 3;
// mostramos el resultado
alert("El promedio de las notas es: " + promedio);