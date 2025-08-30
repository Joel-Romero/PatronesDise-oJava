
class Engine { start() {} }
class Tire { roll() {} }

class ElectricEngine extends Engine {
  start() { console.log("🔋 Motor eléctrico encendido"); }
}
class ElectricTire extends Tire {
  roll() { console.log("🛞 Llantas para auto eléctrico rodando"); }
}

class GasolineEngine extends Engine {
  start() { console.log("⛽ Motor de gasolina rugiendo"); }
}
class GasolineTire extends Tire {
  roll() { console.log("🛞 Llantas reforzadas para gasolina rodando"); }
}

class CarFactory {
  createEngine() {}
  createTire() {}
}

class ElectricCarFactory extends CarFactory {
  createEngine() { return new ElectricEngine(); }
  createTire() { return new ElectricTire(); }
}
class GasolineCarFactory extends CarFactory {
  createEngine() { return new GasolineEngine(); }
  createTire() { return new GasolineTire(); }
}

let factory = new ElectricCarFactory();
const engine = factory.createEngine();
const tire = factory.createTire();

engine.start();
tire.roll();
