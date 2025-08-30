class Cafe {
  costo() { return 5; }
  descripcion() { return "☕ Café simple"; }
}

class CafeDecorator {
  constructor(cafe) {
    this.cafe = cafe;
  }

  costo() { return this.cafe.costo(); }
  descripcion() { return this.cafe.descripcion(); }
}

class ConLeche extends CafeDecorator {
  costo() { return super.costo() + 2; }
  descripcion() { return super.descripcion() + " + leche"; }
}

class ConAzucar extends CafeDecorator {
  costo() { return super.costo() + 1; }
  descripcion() { return super.descripcion() + " +  azúcar"; }
}

let cafe = new ConAzucar(new ConLeche(new Cafe()));
console.log(cafe.descripcion());
console.log("Precio: $" + cafe.costo());
