class TipoEnemigo {
  constructor(nombre, textura, sonido) {
    this.nombre = nombre;
    this.textura = textura;
    this.sonido = sonido;
  }

  mostrar(x, y) {
    console.log(`Mostrando ${this.nombre} en (${x},${y}) con textura ${this.textura} y sonido ${this.sonido}`);
  }
}

class FabricaEnemigos {
  static tipos = {};

  static obtenerTipo(nombre, textura, sonido) {
    if (!FabricaEnemigos.tipos[nombre]) {
      FabricaEnemigos.tipos[nombre] = new TipoEnemigo(nombre, textura, sonido);
    }
    return FabricaEnemigos.tipos[nombre];
  }
}

class Enemigo {
  constructor(x, y, tipo) {
    this.x = x;
    this.y = y;
    this.tipo = tipo;
  }

  dibujar() {
    this.tipo.mostrar(this.x, this.y);
  }
}

const tipoOrco = FabricaEnemigos.obtenerTipo("Orco", "orco.png", "orco.mp3");
const tipoElfo = FabricaEnemigos.obtenerTipo("Elfo", "elfo.png", "elfo.mp3");

const enemigos = [
  new Enemigo(10, 20, tipoOrco),
  new Enemigo(30, 40, tipoElfo),
  new Enemigo(50, 60, tipoOrco),
  new Enemigo(70, 80, tipoElfo)
];

enemigos.forEach(e => e.dibujar());
