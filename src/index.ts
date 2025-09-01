/*
Open Closed Principle (OCP) Demo in TypeScript
----------------------------------------------
Definition: 
    "Software entities should be open for extension, but closed for modification."

We'll show:
  1. A BAD implementation (violates OCP).
  2. A GOOD implementation using Registry + Factory pattern.
*/

import PrintableRegistry from "./registry";

// --------------------------------------------------
// ❌ BAD: OCP Violated (switch statement)
// --------------------------------------------------
class ViolentPrinter {
  print(input: any): string {
    switch (typeof input) {
      case "string":
        return `You entered a string: ${input}`;
      case "number":
        return `You entered a number: ${input}`;
      default:
        return "Unsupported type";
    }
  }
}

// Problem: To add new types (boolean, date, etc.),
// we must MODIFY this class every time → OCP violated.

const badPrinter = new ViolentPrinter();
console.log(badPrinter.print("hello"));
console.log(badPrinter.print(123));
// console.log(badPrinter.print(true)); // not supported

// --------------------------------------------------
// ✅ GOOD: OCP Respected with Registry + Factory
// --------------------------------------------------

// 1. Define interface (contract)
export interface Printable<T> {
  print(input: T): string;
}

// 2. Implementations for each type
class PrintString implements Printable<string> {
  print(input: string): string {
    return `You entered a string: ${input}`;
  }
}

class PrintNumber implements Printable<number> {
  print(input: number): string {
    return `You entered a number: ${input}`;
  }
}

// Example extension: Boolean printer
class PrintBoolean implements Printable<boolean> {
  print(input: boolean): string {
    return `You entered a boolean: ${input}`;
  }
}
// 3. Registry / Factory
// implementation in registry.ts

// 4. Register implementations
PrintableRegistry.register("string", PrintString);
PrintableRegistry.register("number", PrintNumber);
PrintableRegistry.register("boolean", PrintBoolean);

// 5. Use the factory
const stringPrinter = PrintableRegistry.create<string>("string");
console.log(stringPrinter.print("OCP"));

const numberPrinter = PrintableRegistry.create<number>("number");
console.log(numberPrinter.print(42));

const boolPrinter = PrintableRegistry.create<boolean>("boolean");
console.log(boolPrinter.print(true));

/*
Benefits:
  - To support new types, just create a new class (e.g. PrintDate)
    and register it → NO modification to existing code.
  - Open for extension, closed for modification.
*/
