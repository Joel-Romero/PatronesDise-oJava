class NewsAgency {
  constructor() {
    this.subscribers = [];
    this.latestNews = "";
  }

  subscribe(subscriber) {
    this.subscribers.push(subscriber);
  }

  publish(news) {
    this.latestNews = news;
    console.log(`Noticia publicada: ${news}`);
    this.subscribers.forEach(s => s.update(news));
  }
}

class Subscriber {
  constructor(name) {
    this.name = name;
  }

  update(news) {
    console.log(`${this.name} recibió la noticia: ${news}`);
  }
}

const agency = new NewsAgency();
const alice = new Subscriber("Alice");
const bob = new Subscriber("Bob");

agency.subscribe(alice);
agency.subscribe(bob);

agency.publish("Nuevo iPhone lanzado!");
