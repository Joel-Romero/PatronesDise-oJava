class Notificador {
  enviar(mensaje) {}
}

class NotificadorEmail extends Notificador {
  enviar(mensaje) {
    console.log(`📧 Email: ${mensaje}`);
  }
}

class NotificadorDecorator extends Notificador {
  constructor(notificador) {
    super();
    this.notificador = notificador;
  }

  enviar(mensaje) {
    this.notificador.enviar(mensaje);
  }
}

class NotificadorSMS extends NotificadorDecorator {
  enviar(mensaje) {
    super.enviar(mensaje);
    console.log(`📱 SMS: ${mensaje}`);
  }
}

class NotificadorWhatsApp extends NotificadorDecorator {
  enviar(mensaje) {
    super.enviar(mensaje);
    console.log(`🔔 WhatsApp: ${mensaje}`);
  }
}

const notificador = new NotificadorWhatsApp(
                      new NotificadorSMS(
                        new NotificadorEmail()
                      ));

notificador.enviar("Reunión a las 10 AM");
