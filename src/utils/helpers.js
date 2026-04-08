import { CATEGORIES } from "../constants/data";

// Format a number as Indian rupees: 2400 → "₹2,400"
export function fmt(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

// Look up a category's color by its name
export function getCatColor(name) {
  return CATEGORIES.find(c => c.name === name)?.color || "#888780";
}

// Look up a category's emoji icon by its name
export function getCatIcon(name) {
  return CATEGORIES.find(c => c.name === name)?.icon || "📦";
}