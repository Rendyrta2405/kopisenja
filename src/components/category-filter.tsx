"use client";

import { motion } from "framer-motion";

type Category = "all" | "espresso" | "manual-brew" | "food";

const categories: { id: Category; label: string; count: number }[] = [
  { id: "all", label: "Semua Koleksi", count: 14 },
  { id: "espresso", label: "Espresso Based", count: 5 },
  { id: "manual-brew", label: "Manual Brew", count: 5 },
  { id: "food", label: "Kitchen", count: 4 },
];

interface CategoryFilterProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export default function CategoryFilter({
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 md:gap-4">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className="relative group py-3 px-1 overflow-hidden"
            data-hoverable
          >
            {/* Background fill animation */}
            {isActive && (
              <motion.div
                layoutId="activeCategoryBg"
                className="absolute inset-0 bg-senja-brown dark:bg-senja-cream rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}

            {/* Text dengan color swap */}
            <span
              className={`relative z-10 text-sm md:text-base font-medium transition-colors duration-300 ${
                isActive
                  ? "text-senja-cream dark:text-senja-brown"
                  : "text-senja-brown/80 dark:text-senja-cream/80 group-hover:text-senja-brown dark:group-hover:text-senja-cream"
              }`}
            >
              {cat.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}