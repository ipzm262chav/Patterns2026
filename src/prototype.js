export class Enemy {
  constructor(name, health, weapon) {
    this.name = name;
    this.health = health;
    this.weapon = weapon;
  }

  clone() {
    return new Enemy(this.name, this.health, { ...this.weapon });
  }
}

export function prototypeDemo() {
  const original = new Enemy("Лучник", 100, { name: "лук", damage: 15 });
  const clone = original.clone();
  clone.name = "Старший лучник";
  clone.weapon.damage = 20;

  return `Оригінал: ${original.name}, ${original.weapon.damage} шкоди; клон: ${clone.name}, ${clone.weapon.damage} шкоди`;
}
