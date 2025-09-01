import { Printable } from ".";

type Constructor<T> = new () => Printable<T>;

export default class PrintableRegistry {
  private static registry = new Map<string, Constructor<any>>();

  static register<T>(type: string, ctor: Constructor<T>) {
    this.registry.set(type, ctor);
  }

  static create<T>(type: string): Printable<T> {
    const ctor = this.registry.get(type);
    if (!ctor) {
      throw new Error(`No Printable implementation for "${type}"`);
    }
    return new ctor();
  }
}
