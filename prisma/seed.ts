import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const foods = [
  { name: "Roti", brand: "MacroMind Kitchen", barcode: "890100000001", category: "Indian staples", description: "Whole wheat flatbread", servingSize: 1, servingUnit: "piece", calories: 120, proteinG: 3.1, carbsG: 18.4, fatG: 3.7, fiberG: 2.4, sugarG: 0.8, sodiumMg: 140, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Dal Tadka", brand: "MacroMind Kitchen", barcode: "890100000002", category: "Indian staples", description: "Tempered lentil curry", servingSize: 1, servingUnit: "bowl", calories: 180, proteinG: 10, carbsG: 24, fatG: 4, fiberG: 7.2, sugarG: 2.1, sodiumMg: 290, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Steamed Rice", brand: "MacroMind Kitchen", barcode: "890100000003", category: "Indian staples", description: "Cooked white rice", servingSize: 1, servingUnit: "bowl", calories: 210, proteinG: 4.3, carbsG: 45, fatG: 0.5, fiberG: 0.7, sugarG: 0.1, sodiumMg: 5, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Paneer Bhurji", brand: "MacroMind Kitchen", barcode: "890100000004", category: "Indian mains", description: "Scrambled cottage cheese", servingSize: 1, servingUnit: "cup", calories: 260, proteinG: 18, carbsG: 7, fatG: 18, fiberG: 1.2, sugarG: 3.8, sodiumMg: 310, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Greek Yogurt", brand: "Healthy Spoon", barcode: "890100000005", category: "Dairy", description: "Plain strained yogurt", servingSize: 1, servingUnit: "cup", calories: 130, proteinG: 17, carbsG: 9, fatG: 3, fiberG: 0, sugarG: 6, sodiumMg: 65, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Rolled Oats", brand: "Healthy Spoon", barcode: "890100000006", category: "Breakfast", description: "Dry rolled oats", servingSize: 1, servingUnit: "cup", calories: 150, proteinG: 5, carbsG: 27, fatG: 3, fiberG: 4, sugarG: 1, sodiumMg: 2, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Chicken Breast", brand: "Lean Farm", barcode: "890100000007", category: "Protein", description: "Grilled skinless chicken breast", servingSize: 100, servingUnit: "g", calories: 165, proteinG: 31, carbsG: 0, fatG: 3.6, fiberG: 0, sugarG: 0, sodiumMg: 74, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Boiled Eggs", brand: "Farm Fresh", barcode: "890100000008", category: "Protein", description: "Whole boiled egg", servingSize: 2, servingUnit: "piece", calories: 140, proteinG: 12, carbsG: 1.2, fatG: 10, fiberG: 0, sugarG: 1.1, sodiumMg: 124, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Banana", brand: "Fresh Market", barcode: "890100000009", category: "Fruit", description: "Medium banana", servingSize: 1, servingUnit: "piece", calories: 105, proteinG: 1.3, carbsG: 27, fatG: 0.4, fiberG: 3.1, sugarG: 14.4, sodiumMg: 1, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Apple", brand: "Fresh Market", barcode: "890100000010", category: "Fruit", description: "Medium apple", servingSize: 1, servingUnit: "piece", calories: 95, proteinG: 0.5, carbsG: 25, fatG: 0.3, fiberG: 4.4, sugarG: 19, sodiumMg: 2, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Peanut Butter", brand: "Nut Spread", barcode: "890100000011", category: "Spreads", description: "Smooth peanut butter", servingSize: 2, servingUnit: "tbsp", calories: 190, proteinG: 7, carbsG: 8, fatG: 16, fiberG: 2, sugarG: 3, sodiumMg: 150, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Brown Bread", brand: "Daily Bake", barcode: "890100000012", category: "Bakery", description: "Whole wheat sliced bread", servingSize: 2, servingUnit: "slice", calories: 150, proteinG: 6, carbsG: 28, fatG: 2, fiberG: 4, sugarG: 4, sodiumMg: 240, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Mixed Nuts", brand: "Nut Vault", barcode: "890100000013", category: "Snacks", description: "Roasted unsalted mixed nuts", servingSize: 30, servingUnit: "g", calories: 180, proteinG: 6, carbsG: 6, fatG: 15, fiberG: 3, sugarG: 1.8, sodiumMg: 3, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Protein Shake", brand: "MacroFuel", barcode: "890100000014", category: "Supplements", description: "Whey protein shake", servingSize: 1, servingUnit: "scoop", calories: 125, proteinG: 24, carbsG: 3, fatG: 2, fiberG: 0, sugarG: 2, sodiumMg: 80, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Poha", brand: "MacroMind Kitchen", barcode: "890100000015", category: "Breakfast", description: "Flattened rice with vegetables", servingSize: 1, servingUnit: "bowl", calories: 250, proteinG: 5, carbsG: 40, fatG: 7, fiberG: 3, sugarG: 4, sodiumMg: 260, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Idli", brand: "MacroMind Kitchen", barcode: "890100000016", category: "Breakfast", description: "Steamed rice cakes", servingSize: 2, servingUnit: "piece", calories: 128, proteinG: 4.2, carbsG: 24, fatG: 1.1, fiberG: 1.5, sugarG: 0.3, sodiumMg: 180, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Sambar", brand: "MacroMind Kitchen", barcode: "890100000017", category: "Indian mains", description: "South Indian lentil stew", servingSize: 1, servingUnit: "bowl", calories: 150, proteinG: 7, carbsG: 20, fatG: 4, fiberG: 5, sugarG: 4, sodiumMg: 320, source: "SEED", verifiedStatus: "VERIFIED" },
  { name: "Upma", brand: "MacroMind Kitchen", barcode: "890100000018", category: "Breakfast", description: "Semolina breakfast", servingSize: 1, servingUnit: "bowl", calories: 230, proteinG: 6, carbsG: 34, fatG: 7, fiberG: 3, sugarG: 3, sodiumMg: 290, source: "SEED", verifiedStatus: "VERIFIED" }
];

async function main() {
  await prisma.food.deleteMany();
  await prisma.food.createMany({ data: foods });
  console.log(`Seeded ${foods.length} foods.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
