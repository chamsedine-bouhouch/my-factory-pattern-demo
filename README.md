# Factory Pattern Example in TypeScript

This project demonstrates a simple implementation of the **Factory / Registry pattern** in TypeScript.

---

## 📦 Requirements
- [Node.js](https://nodejs.org/) v18+
- npm (comes with Node.js)

---

## 🚀 Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/chamsedine-bouhouch/my-factory-pattern-demo.git
cd my-factory-pattern-demo
npm install
```
## ▶️ Run the Project
```bash
npm start
```
## 🛠️ Build the Project
```bash
npm run build
```
## 📂 Project Structure
```bash
my-factory-pattern-demo/
├── src/
│   ├── registry.ts   # Registry / Factory implementation
│   ├── index.ts      # Entry point
├── package.json
├── tsconfig.json
└── README.md
```

## 📝 Notes

The Map class requires ES2015 or later.

Ensure your tsconfig.json has the following under compilerOptions:

```json
{
  "compilerOptions": {
    "target": "ES2015",
    "lib": ["ES2015", "DOM"]
  }
}
```