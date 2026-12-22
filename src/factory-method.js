export class Button {
  constructor(platform) {
    this.platform = platform;
  }

  render() {
    throw new Error("Метод render() має бути перевизначений");
  }
}

export class WindowsButton extends Button {
  constructor() {
    super("Windows");
  }

  render() {
    return "Кнопка у стилі Windows";
  }
}

export class WebButton extends Button {
  constructor() {
    super("Web");
  }

  render() {
    return "Кнопка у стилі Web";
  }
}

export class Dialog {
  createButton() {
    throw new Error("Фабричний метод має бути перевизначений");
  }

  render() {
    return this.createButton().render();
  }
}

export class WindowsDialog extends Dialog {
  createButton() {
    return new WindowsButton();
  }
}

export class WebDialog extends Dialog {
  createButton() {
    return new WebButton();
  }
}

export function factoryMethodDemo() {
  return `${new WindowsDialog().render()} | ${new WebDialog().render()}`;
}
