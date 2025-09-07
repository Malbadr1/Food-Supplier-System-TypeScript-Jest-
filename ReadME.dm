Step 1 — Create the project folder
Open your terminal in VS Code and run:

mkdir food-supplier-system
cd food-supplier-system
npm init -y

Step 2 — Install TypeScript:
npm install typescript --save-dev

Step 3 — Create the tsconfig.json file:
npx tsc --init

Step 4 — Configure tsconfig.json
Open tsconfig.json and edit the important options:

{
  "compilerOptions": {
    "target": "ES6",                    
    "module": "commonjs",               
    "rootDir": "./src",                 
    "outDir": "./dist",                 
    "strict": true,                     
    "esModuleInterop": true,            
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true
  }
}


Step 5 — Create source folder
mkdir src
mkdir dist
mkdir src/index.ts
console.log("Welcome to Food Supplier System!");


Step 6 — Run the compiler in watch mode:
npx tsc --watch
node dist/index.js


food-supplier-system/
│
├── src/
│   ├── models/
│   │   ├── Product.ts
│   │   ├── Supplier.ts
│   │   ├── Order.ts
│   │   └── interfaces/
│   │       ├── IProduct.ts
│   │       ├── ISupplier.ts
│   │       └── IOrder.ts
│   │
│   ├── enums/
│   │   ├── ProductCategory.ts
│   │   └── OrderStatus.ts
│   │
│   ├── services/
│   │   ├── InventoryService.ts
│   │   └── OrderService.ts
│   │
│   ├── index.ts
│
├── tsconfig.json
└── package.json

