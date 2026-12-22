export class Pizza {
  constructor() {
    this.size = "";
    this.cheese = false;
    this.toppings = [];
  }
}

export class PizzaBuilder {
  constructor() {
    this.pizza = new Pizza();
  }

  setSize(size) {
    this.pizza.size = size;
    return this;
  }

  addCheese() {
    this.pizza.cheese = true;
    return this;
  }

  addTopping(topping) {
    this.pizza.toppings.push(topping);
    return this;
  }

  build() {
    return this.pizza;
  }
}

export function builderDemo() {
  const pizza = new PizzaBuilder()
    .setSize("велика")
    .addCheese()
    .addTopping("перець")
    .build();

  return `Піца: ${pizza.size}, сир=${pizza.cheese ? "так" : "ні"}, начинки=${pizza.toppings.join(", ")}`;
}
