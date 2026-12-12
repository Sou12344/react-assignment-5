export const PRODUCTS = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Audio",
    price: 1999,
    description: "Over-ear wireless headphones with deep bass and 25h battery.",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 2799,
    description: "Compact tactile keyboard with clean keycaps for daily coding.",
  },
  {
    id: 3,
    name: "Smart Fitness Band",
    category: "Wearables",
    price: 1499,
    description: "Lightweight band tracking steps, heart rate, and sleep.",
  },
  {
    id: 4,
    name: "USB-C Fast Charger",
    category: "Electronics",
    price: 899,
    description: "65W compact wall adapter for laptops and smartphones.",
  },
  {
    id: 5,
    name: "Laptop Backpack",
    category: "Bags",
    price: 1299,
    description: "Water-resistant everyday bag with padded 15.6-inch sleeve.",
  },
  {
    id: 6,
    name: "Desk Lamp",
    category: "Workspace",
    price: 999,
    description: "Adjustable LED study lamp with warm and cool light modes.",
  },
];

export const COUPONS = {
  SAVE10: { code: "SAVE10", discountPercent: 10, label: "10% off on cart subtotal" },
  SAVE20: { code: "SAVE20", discountPercent: 20, label: "20% off on cart subtotal" },
  STUDENT15: { code: "STUDENT15", discountPercent: 15, label: "15% student discount" },
};

export const GST_RATE = 0.18;