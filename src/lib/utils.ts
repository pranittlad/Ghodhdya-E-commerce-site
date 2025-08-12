import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

import { menSampleProducts, womenSampleProducts } from "@/data/sampleProducts";

const allProducts = [...menSampleProducts, ...womenSampleProducts];

export const fetchProductById = async (id: string) => {
  return allProducts.find((product) => product.id === id);
};