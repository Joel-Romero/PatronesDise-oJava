class Letra {
  constructor(caracter) {
    this.caracter = caracter;
  }

  mostrar(x, y) {
    console.log(`Mostrando '${this.caracter}' en posición (${x}, ${y})`);
  }
}

class FabricaLetras {
  static letras = {};

  static obtenerLetra(caracter) {
    if (!this.letras[caracter]) {
      this.letras[caracter] = new Letra(caracter);
    }
    return this.letras[caracter];
  }
}

const texto = "ABAAB";
let x = 0;

for (let c of texto) {
  const letra = FabricaLetras.obtenerLetra(c);
  letra.mostrar(x, 0);
  x++;
}
