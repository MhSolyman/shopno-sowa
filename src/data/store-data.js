export const products = [
  { id: 1, name: "রসগোল্লা", category: "মিষ্টি", price: 150, old: 180, image: "/products/roshogolla.webp", badge: "সবচেয়ে বেশি বিক্রি" },
  { id: 2, name: "দুধ পুলি পিঠা", category: "পিঠা", price: 120, image: "/products/puli.webp", badge: "নতুন" },
  { id: 3, name: "মালাই চমচম", category: "মিষ্টি", price: 160, image: "/products/chomchom.webp", badge: "জনপ্রিয়" },
  { id: 4, name: "পিঠা প্ল্যাটার", category: "পিঠা", price: 250, image: "/products/pitha-platter.webp" },
  { id: 5, name: "নারকেল নাড়ু", category: "মিষ্টি", price: 140, image: "/products/naru.webp" },
  { id: 6, name: "ঝাল নিমকি", category: "স্ন্যাকস", price: 90, image: "/products/category-snacks.webp" },
  { id: 7, name: "আমের আচার", category: "আচার", price: 180, image: "/products/category-special.webp" },
  { id: 8, name: "মিষ্টি উপহার বক্স", category: "উপহার", price: 450, image: "/products/category-gift.webp" },
];
export const categories = [
  { name: "সব", label: "সব পণ্য", image: "/products/category-misti.webp" },
  { name: "মিষ্টি", label: "মিষ্টি", image: "/products/category-misti.webp" },
  { name: "পিঠা", label: "পিঠা", image: "/products/category-pitha.webp" },
  { name: "স্ন্যাকস", label: "স্ন্যাকস", image: "/products/category-snacks.webp" },
  { name: "আচার", label: "স্পেশাল খাবার", image: "/products/category-special.webp" },
  { name: "উপহার", label: "ঐতিহ্যবাহী পণ্য", image: "/products/category-gift.webp" },
];
export const money = (n) => `৳ ${n.toLocaleString("bn-BD")}`;
