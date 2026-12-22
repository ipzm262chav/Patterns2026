export class ModernButton {
  render() {
    return "Modern-кнопка";
  }
}

export class ModernCheckbox {
  render() {
    return "Modern-прапорець";
  }
}

export class ClassicButton {
  render() {
    return "Classic-кнопка";
  }
}

export class ClassicCheckbox {
  render() {
    return "Classic-прапорець";
  }
}

export class ModernFactory {
  createButton() {
    return new ModernButton();
  }

  createCheckbox() {
    return new ModernCheckbox();
  }
}

export class ClassicFactory {
  createButton() {
    return new ClassicButton();
  }

  createCheckbox() {
    return new ClassicCheckbox();
  }
}

export function abstractFactoryDemo() {
  const factory = new ModernFactory();
  return `${factory.createButton().render()}, ${factory.createCheckbox().render()}`;
}
