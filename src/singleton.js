export class Logger {
  static instance;

  constructor() {
    if (Logger.instance) {
      return Logger.instance;
    }

    this.logs = [];
    Logger.instance = this;
  }

  log(message) {
    this.logs.push(message);
  }
}

export function singletonDemo() {
  const first = new Logger();
  const second = new Logger();

  first.log("Програму запущено");

  return `Одинаки однакові: ${first === second}; логів: ${second.logs.length}`;
}
