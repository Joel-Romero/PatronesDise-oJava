class Subject {
  constructor() {
    this.observers = [];
  }

  addObserver(observer) {
    this.observers.push(observer);
  }

  notifyObservers(data) {
    this.observers.forEach(observer => observer.update(data));
  }
}

class Customer {
  constructor(name) {
    this.name = name;
  }

  update(product) {
    console.log(`${this.name} recibió notificación: ${product.name} en stock = ${product.inStock}`);
  }
}

class Product extends Subject {
  constructor(name) {
    super();
    this.name = name;
    this.inStock = false;
  }

  setInStock(value) {
    this.inStock = value;
    this.notifyObservers(this);
  }
}

// --- Uso ---
const laptop = new Product("Laptop");
const john = new Customer("John");
const jane = new Customer("Jane");

laptop.addObserver(john);
laptop.addObserver(jane);

laptop.setInStock(true);
laptop.setInStock(false);
