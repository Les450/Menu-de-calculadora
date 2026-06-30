class CalculadoraController {
  async init(opcion, preguntar) {
    switch (opcion) {
      case 1: {
        const a = parseFloat(await preguntar('Ingrese el primer numero: '));
        const b = parseFloat(await preguntar('Ingrese el segundo numero: '));
        console.log('Resultado:', this.sumar(a, b));
        break;
      }
      case 2: {
        const a = parseFloat(await preguntar('Ingrese el primer numero: '));
        const b = parseFloat(await preguntar('Ingrese el segundo numero: '));
        console.log('Resultado:', this.restar(a, b));
        break;
      }
      case 3: {
        const a = parseFloat(await preguntar('Ingrese el primer numero: '));
        const b = parseFloat(await preguntar('Ingrese el segundo numero: '));
        console.log('Resultado:', this.multiplicar(a, b));
        break;
      }
      case 4: {
        const a = parseFloat(await preguntar('Ingrese el primer numero: '));
        const b = parseFloat(await preguntar('Ingrese el segundo numero: '));
        if (b === 0) {
          console.log('No es posible dividir entre cero.');
        } else {
          console.log('Resultado:', this.dividir(a, b));
        }
        break;
      }
      case 5:
        console.log('Saliendo...');
        break;
      default:
        console.log('Opcion no valida.');
        break;
    }
  }

  sumar(a, b) {
    return a + b;
  }

  restar(a, b) {
    return a - b;
  }

  multiplicar(a, b) {
    return a * b;
  }

  dividir(a, b) {
    return a / b;
  }
}

export default CalculadoraController;
