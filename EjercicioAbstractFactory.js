
class Button {
  render() {}
}
class Dialog {
  render() {}
}

class WindowsButton extends Button {
  render() {
    console.log("Renderizando botón de Windows");
  }
}
class WindowsDialog extends Dialog {
  render() {
    console.log("Renderizando diálogo de Windows");
  }
}

class MacOSButton extends Button {
  render() {
    console.log("Renderizando botón de MacOS");
  }
}
class MacOSDialog extends Dialog {
  render() {
    console.log("Renderizando diálogo de MacOS");
  }
}

class UIFactory {
  createButton() {}
  createDialog() {}
}

class WindowsUIFactory extends UIFactory {
  createButton() { return new WindowsButton(); }
  createDialog() { return new WindowsDialog(); }
}
class MacOSUIFactory extends UIFactory {
  createButton() { return new MacOSButton(); }
  createDialog() { return new MacOSDialog(); }
}

let osType = "MacOS";
let factory;

if (osType === "Windows") factory = new WindowsUIFactory();
else if (osType === "MacOS") factory = new MacOSUIFactory();
else throw new Error("SO no soportado");

const button = factory.createButton();
const dialog = factory.createDialog();

button.render();
dialog.render();
