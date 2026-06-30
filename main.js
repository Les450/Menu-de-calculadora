import { createInterface } from 'readline';
import CalculadoraController from './controllers/CalculadoraController.js';

const rl = createInterface({
  input: process.stdin,
  output: process.stdout
});

function preguntar(pregunta) {
  return new Promise((resolve) => {
    rl.question(pregunta, resolve);
  });
}

function mostrarMenu() {
  console.log('\n========= MENU =========');
  console.log('1. Sumar');
  console.log('2. Restar');
  console.log('3. Multiplicar');
  console.log('4. Dividir');
  console.log('5. Salir');
  console.log('========================');
}

async function main() {
  const controller = new CalculadoraController();
  let opcion;

  do {
    mostrarMenu();
    opcion = parseInt(await preguntar('Seleccione una opcion: '), 10);
    await controller.init(opcion, preguntar);
  } while (opcion !== 5);

  rl.close();
}

main();
