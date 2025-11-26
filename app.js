const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Función que devuelve una promesa para usar await
function preguntar(pregunta) {
  return new Promise(resolve => {
    rl.question(pregunta, respuesta => {
      resolve(respuesta);
    });
  });
}

(async function () {

  // -----------------------------
  // PARTE I – CICLO FOR
  // -----------------------------

  console.log("=== PARTE I: FOR ===");

  // 1. Conteo ascendente 1 al 10
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }

  // 2. Conteo descendente 5 al 0
  for (let i = 5; i >= 0; i--) {
    console.log(i);
  }

  // 3. Números pares entre 2 y 12
  for (let i = 2; i <= 12; i += 2) {
    console.log(i);
  }

  // 4. Repetición de mensaje (3 veces)
  for (let i = 1; i <= 3; i++) {
    console.log("¡Voy por mi café número " + i + "!");
  }

  // 5. Suma total del 1 al 5
  let suma = 0;
  for (let i = 1; i <= 5; i++) {
    suma += i;
  }
  console.log("La suma total es:", suma);


  // -----------------------------
  // PARTE II – CICLO WHILE
  // -----------------------------
  console.log("=== PARTE II: WHILE ===");

  // 1. Adivinar número secreto
  let numeroSecreto = 7;
  let numeroIngresado = Number(await preguntar("Adiviná el número secreto (entre 1 y 10): "));

  while (numeroIngresado !== numeroSecreto) {
    numeroIngresado = Number(await preguntar("Incorrecto. Intentá otra vez: "));
  }

  console.log("¡Correcto! El número secreto era", numeroSecreto);

  // 2. Múltiplos de 5 entre 20 y 50
  let num = 20;
  while (num <= 50) {
    console.log(num);
    num += 5;
  }

  // 3. Simulación de carga
  let carga = 0;
  while (carga <= 100) {
    console.log("Cargando... " + carga + "%");
    carga += 10;
  }


  // -----------------------------
  // PARTE III – DO...WHILE
  // -----------------------------
  console.log("=== PARTE III: DO...WHILE ===");

  // 4. Validación de edad
  let edad;
  do {
    edad = Number(await preguntar("Ingresá tu edad: "));
  } while (edad < 18 || isNaN(edad));

  console.log("Edad válida:", edad);

  // 5. Suma hasta que ingrese 0
  let total = 0;
  let numero;

  do {
    numero = Number(await preguntar("Ingresá un número (0 para terminar): "));
    total += numero;
  } while (numero !== 0);

  console.log("La suma total es:", total);

  // 6. Menú simple
  let opcion;

  do {
    opcion = Number(await preguntar(
      "\nMENÚ:\n1. Ver estado\n2. Configuración\n3. Salir\nElegí una opción: "
    ));

    switch (opcion) {
      case 1:
        console.log("Mostrando estado...");
        break;
      case 2:
        console.log("Entrando a configuración...");
        break;
      case 3:
        console.log("Saliendo del menú...");
        break;
      default:
        console.log("Opción inválida");
    }

  } while (opcion !== 3);

  rl.close();

})();
