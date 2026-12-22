import { singletonDemo } from "./singleton.js";
import { factoryMethodDemo } from "./factory-method.js";
import { abstractFactoryDemo } from "./abstract-factory.js";
import { builderDemo } from "./builder.js";
import { prototypeDemo } from "./prototype.js";

console.log("Лабораторна робота №4 — породжуючі патерни");
console.log(`1. Одинак: ${singletonDemo()}`);
console.log(`2. Фабричний метод: ${factoryMethodDemo()}`);
console.log(`3. Абстрактна фабрика: ${abstractFactoryDemo()}`);
console.log(`4. Будівельник: ${builderDemo()}`);
console.log(`5. Прототип: ${prototypeDemo()}`);
