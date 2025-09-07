# 🛒 Food Supplier System (TypeScript + Jest)

A simple, modular inventory management system for food products, built using **TypeScript** and tested using **Jest**.

---

## 📁 Project Structure

food-supplier-system/
│
├── src/ # Source code
│ ├── enums/
│ │ └── ProductCategory.ts # Enum for product categories
│ ├── models/
│ │ └── Product.ts # Product class
│ └── services/
│ └── InventoryService.ts # Inventory logic (stock management, lookup, etc.)
│
├── tests/ # Unit tests using Jest
│ ├── Product.test.ts # Tests for the Product model
│ └── InventoryService.test.ts # Tests for InventoryService
│
├── package.json # Project metadata and scripts
├── tsconfig.json # TypeScript compiler options
└── README.md # Project documentati


# ✅ TypeScript + Jest Setup Guide

This project demonstrates how to **set up a testing environment using Jest in a TypeScript project**, including configuration from scratch.

---

## 🧰 Requirements

Make sure you have the following installed:

- [Node.js](https://nodejs.org/en/) (version 16+)
- npm (comes with Node.js)
- Text Editor (e.g., VSCode)

---

## ⚙️ 1. Initialize the Project

```bash
mkdir food-supplier-system
cd food-supplier-system
npm init -y


📦 2. Install Dependencies
Runtime dependencies (if needed):
bash
 
npm install

Development dependencies:
bash
 
npm install --save-dev typescript jest ts-jest @types/jest


🛠️ 3. Initialize TypeScript and Jest
Initialize TypeScript config:
bash

npx tsc --init
Then open tsconfig.json and make sure you have these settings:

json
 
{
  "target": "ES2016",
  "module": "commonjs",
  "strict": true,
  "esModuleInterop": true,
  "skipLibCheck": true,
  "forceConsistentCasingInFileNames": true,
  "outDir": "./dist",
  "rootDir": "./src"
}
Initialize Jest config:
bash
 
npx ts-jest config:init
This creates jest.config.js, with content like:

js
 
/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
};


📁 4. Project Structure
pgsql
 
food-supplier-system/
│
├── src/                # Source code
│   └── index.ts
│
├── tests/              # Jest test files
│   └── yourFile.test.ts
│
├── jest.config.js      # Jest configuration
├── tsconfig.json       # TypeScript configuration
├── package.json
└── README.md
🧪 5. Add npm Scripts
In your package.json, add:

json
 
"scripts": {
  "build": "tsc",
  "test": "jest"
}


✍️ 6. Create a Test File
Example: tests/Math.test.ts

ts
 
describe("Math Operations", () => {
  test("adds numbers correctly", () => {
    const result = 2 + 3;
    expect(result).toBe(5);
  });
});
To run:


bash
 
npm test
🔄 7. Watch mode (optional)
If you're using tsc --watch, run:

bash
 
npx tsc --watch
This auto-compiles files on change.

