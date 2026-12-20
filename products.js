
"use strict";

window.PRODUCTS = [
  // EXIDE BATTERIES
  { name: "Exide Two Wheeler Battery", category: "Batteries", brand: "Exide", size: "2.5LB", voltage: "12V", partNumber: "2.5", description: "Two-wheeler battery", image: "images/battery.jpg", productType: "battery" },
  { name: "Exide Two Wheeler Battery", category: "Batteries", brand: "Exide", size: "4LB", voltage: "12V", partNumber: "4LB", description: "Two-wheeler battery", image: "images/battery.jpg", productType: "battery" },
  { name: "Exide Two Wheeler Battery", category: "Batteries", brand: "Exide", size: "5LB", voltage: "12V", partNumber: "5LB", description: "Two-wheeler battery", image: "images/battery.jpg", productType: "battery" },
  { name: "Exide Two Wheeler Battery", category: "Batteries", brand: "Exide", size: "ZLZ7", voltage: "12V", partNumber: "XLZ7", description: "Two-wheeler battery", image: "images/battery.jpg", productType: "battery" },
  { name: "Exide Two Wheeler Battery", category: "Batteries", brand: "Exide", size: "9LB", voltage: "12V", partNumber: "9LB", description: "Two-wheeler battery", image: "images/battery.jpg", productType: "battery" },
  { name: "Exide Two Wheeler Battery", category: "Batteries", brand: "Exide", size: "14LB", voltage: "12V", partNumber: "14LB", description: "Two-wheeler battery", image: "images/battery.jpg", productType: "battery" },

  // MONOZONE BATTERIES
  ...["2.5LB", "4LB", "5LB", "7LB", "9LB"].map(size => ({
    name: "Monozone Two Wheeler Battery",
    category: "Batteries",
    brand: "Monozone",
    size,
    voltage: "12V",
    partNumber: "Monozone-001",
    description: "Two-wheeler battery",
    image: "images/battery.jpg",
    productType: "battery"
  })),

  // AMARON BATTERIES
  ...["2.5LB", "4LB", "5LB", "7LB", "9LB"].map(size => ({
    name: "Amaron Two Wheeler Battery",
    category: "Batteries",
    brand: "Amaron",
    size,
    voltage: "12V",
    partNumber: "Amaron-001",
    description: "Two-wheeler battery",
    image: "images/battery.jpg",
    productType: "battery"
  })),

  // SPARE PARTS
  {
    name: "Hero Air Filter",
    category: "Spare Parts",
    brand: "Hero",
    partName: "Air Filter",
    partNumber: "HERO-SP-001",
    description: "Hero automotive spare part",
    image: "images/battery.jpg",
    productType: "sparepart"
  },
  {
    name: "Monozone Air Filter",
    category: "Spare Parts",
    brand: "Monozone",
    partName: "Air Filter",
    partNumber: "MZ-SP-001",
    description: "Monozone automotive spare part",
    image: "images/battery.jpg",
    productType: "sparepart"
  },
  {
    name: "Monozone Clutch Plate",
    category: "Spare Parts",
    brand: "Monozone",
    partName: "Clutch Plate",
    partNumber: "MZ-SP-002",
    description: "Monozone automotive spare part",
    image: "images/battery.jpg",
    productType: "sparepart"
  },
  {
    name: "Monozone Foam Air Filter",
    category: "Spare Parts",
    brand: "Monozone",
    partName: "Foam Air Filter",
    partNumber: "MZ-SP-003",
    description: "Monozone automotive spare part",
    image: "images/battery.jpg",
    productType: "sparepart"
  },

  // ACCESSORIES
  {
    name: "Automotive Accessories",
    category: "Accessories",
    brand: "NBA",
    partName: "Automotive Accessories",
    partNumber: "NBA-ACC-001",
    description: "Automotive accessories",
    image: "images/battery.jpg",
    productType: "sparepart"
  }
];
