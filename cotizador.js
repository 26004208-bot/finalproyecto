const precioBase = 2000;

let nombre = prompt("Ingrese el nombre del asegurado:");
let edad = parseInt(prompt("Ingrese la edad del asegurado:"));

if (edad < 18) {
  alert("No se puede asegurar a menores de edad.");
} else {

  let recargoAsegurado = 0;
  let recargoConyuge = 0;
  let recargoHijos = 0;

  // Recargo por edad asegurado
  if (edad >= 18 && edad <= 24) {
    recargoAsegurado = precioBase * 0.10;
  } else if (edad >= 25 && edad <= 49) {
    recargoAsegurado = precioBase * 0.20;
  } else if (edad >= 50) {
    recargoAsegurado = precioBase * 0.30;
  }

  // Estado civil
  let casado = prompt("¿Está casado? (si/no)");

  if (casado.toLowerCase() === "si") {
    let edadConyuge = parseInt(prompt("Ingrese la edad del cónyuge:"));

    if (edadConyuge >= 18 && edadConyuge <= 24) {
      recargoConyuge = precioBase * 0.10;
    } else if (edadConyuge >= 25 && edadConyuge <= 49) {
      recargoConyuge = precioBase * 0.20;
    } else if (edadConyuge >= 50) {
      recargoConyuge = precioBase * 0.30;
    }
  }

  // Hijos
  let hijos = parseInt(prompt("Ingrese la cantidad de hijos:"));
  recargoHijos = hijos * (precioBase * 0.20);

  // Total
  let total = precioBase + recargoAsegurado + recargoConyuge + recargoHijos;

  alert("Cotización total: Q." + total);
}
