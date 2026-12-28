
"use strict";

// ==================================================
// NBA TRADERS BATTERY HOUSE & AUTO PARTS
// COMPLETE APP.JS
// ==================================================

const WHATSAPP_NUMBER = "917986053541";
const STORAGE_KEY = "nbaTradersOrderList";

const $ = id => document.getElementById(id);

// ==================================================
// LOAD PRODUCTS
// ==================================================

const products = Array.isArray(window.PRODUCTS)
  ? window.PRODUCTS
  : [];

if (!products.length) {
  console.error(
    "NBA TRADERS: No products found. Check products.js."
  );
}

// ==================================================
// HTML ELEMENTS
// ==================================================

const productGrid = $("productGrid");
const searchInput = $("searchInput");
const categoryFilter = $("categoryFilter");
const brandFilter = $("brandFilter");
const clearFiltersButton = $("clearFilters");
const resultCount = $("resultCount");
const emptyState = $("emptyState");

const brandChoices = $("brandChoices");
const sizeSection = $("sizeSection");
const selectedBrandLabel = $("selectedBrandLabel");
const sizeChoices = $("sizeChoices");
const resetFinderButton = $("resetFinder");
const showAllProductsButton = $("showAllBatteries");

const spareBrandChoices = $("spareBrandChoices");
const sparePartSection = $("sparePartSection");
const selectedSpareBrandLabel = $("selectedSpareBrandLabel");
const sparePartChoices = $("sparePartChoices");
const spareResultsLabel = $("spareResultsLabel");
const resetSpareFinderButton = $("resetSpareFinder");

const cartDrawer = $("cartDrawer");
const drawerBackdrop = $("drawerBackdrop");
const openCartButton = $("openCart");
const closeCartButton = $("closeCart");
const cartItems = $("cartItems");
const cartCount = $("cartCount");

const retailerName = $("retailerName");
const retailerTown = $("retailerTown");
const sendOrderButton = $("sendOrder");

// ==================================================
// STATE
// ==================================================

let selectedBatteryBrand = "";
let selectedSpareBrand = "";
let filteredProducts = [...products];

// ==================================================
// PRODUCT HELPERS
// ==================================================

function isBattery(product) {
  return (
    String(product.productType || "").toLowerCase() === "battery" ||
    String(product.category || "").trim().toLowerCase() === "batteries"
  );
}

function isSparePart(product) {
  return (
    String(product.productType || "").toLowerCase() === "sparepart" ||
    String(product.category || "").trim().toLowerCase() === "spare parts"
  );
}

function getProductTitle(product) {
  return product.name || product.partName || "Automotive Product";
}

// ==================================================
// IMAGE PATH FIX
// SUPPORTS MULTIPLE WORDS AND SPACES
// ==================================================

function getProductImage(product) {
  const path = String(
    product.image || "images/battery.jpg"
  )
    .trim()
    .replace(/\\/g, "/");

  // Allow external image URLs
  if (/^(https?:|data:|blob:)/i.test(path)) {
    return path;
  }

  // Support spaces and special characters
  return path
    .split("/")
    .map(segment => {
      try {
        return encodeURIComponent(
          decodeURIComponent(segment)
        );
      } catch {
        return encodeURIComponent(segment);
      }
    })
    .join("/");
}

// ==================================================
// PRODUCT DETAILS
// ==================================================

function getProductDetails(product) {
  const details = [];

  if (product.brand) details.push(product.brand);

  if (product.size) {
    details.push("Size: " + product.size);
  }

  if (product.voltage) {
    details.push(product.voltage);
  }

  if (product.partName) {
    details.push(product.partName);
  }

  if (product.partNumber) {
    details.push("Part No: " + product.partNumber);
  }

  return details.join(" | ");
}

function getUniqueValues(list) {
  return [...new Set(
    list
      .filter(value =>
        value !== undefined && value !== null
      )
      .map(value => String(value).trim())
      .filter(Boolean)
  )].sort((a, b) => a.localeCompare(b));
}

// ==================================================
// POPULATE CATALOGUE FILTERS
// ==================================================

function populateCatalogueFilters() {
  if (categoryFilter) {
    const categories = getUniqueValues(
      products.map(product => product.category)
    );

    categoryFilter.replaceChildren();

    const allCategories = document.createElement("option");

    allCategories.value = "";
    allCategories.textContent = "All Categories";

    categoryFilter.appendChild(allCategories);

    categories.forEach(category => {
      const option = document.createElement("option");

      option.value = category;
      option.textContent = category;

      categoryFilter.appendChild(option);
    });
  }

  if (brandFilter) {
    const brands = getUniqueValues(
      products.map(product => product.brand)
    );

    brandFilter.replaceChildren();

    const allBrands = document.createElement("option");

    allBrands.value = "";
    allBrands.textContent = "All Brands";

    brandFilter.appendChild(allBrands);

    brands.forEach(brand => {
      const option = document.createElement("option");

      option.value = brand;
      option.textContent = brand;

      brandFilter.appendChild(option);
    });
  }
}

function getBatteryBrands() {
  return getUniqueValues(
    products.filter(isBattery).map(product => product.brand)
  );
}

function getSpareBrands() {
  return getUniqueValues(
    products.filter(isSparePart).map(product => product.brand)
  );
}

// ==================================================
// CART STORAGE
// ==================================================

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(item =>
      Number.isInteger(item.productIndex) &&
      item.productIndex >= 0 &&
      item.productIndex < products.length &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );

  } catch (error) {
    console.error("Cart loading error:", error);
    return [];
  }
}

let orderList = loadCart();

function saveCart() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(orderList)
    );
  } catch (error) {
    console.error("Cart saving error:", error);
  }
}

// ==================================================
// OPEN AND CLOSE CART
// ==================================================

function openOrderDrawer() {
  if (cartDrawer) {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }

  if (drawerBackdrop) {
    drawerBackdrop.hidden = false;
    drawerBackdrop.classList.add("show");
  }

  document.body.classList.add("cart-open");
}

function closeOrderDrawer() {
  if (cartDrawer) {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }

  if (drawerBackdrop) {
    drawerBackdrop.classList.remove("show");
    drawerBackdrop.hidden = true;
  }

  document.body.classList.remove("cart-open");
}

if (openCartButton) {
  openCartButton.addEventListener(
    "click",
    openOrderDrawer
  );
}

if (closeCartButton) {
  closeCartButton.addEventListener(
    "click",
    closeOrderDrawer
  );
}

if (drawerBackdrop) {
  drawerBackdrop.addEventListener(
    "click",
    closeOrderDrawer
  );
}

// ==================================================
// ADD PRODUCT TO CART
// ==================================================

function addToOrder(product) {
  const productIndex = products.indexOf(product);

  if (productIndex === -1) {
    console.error("Cannot add product: product not found.");
    return;
  }

  const existingItem = orderList.find(
    item => item.productIndex === productIndex
  );

  if (existingItem) {
    existingItem.quantity++;
  } else {
    orderList.push({
      productIndex,
      quantity: 1
    });
  }

  saveCart();
  updateCart();
  openOrderDrawer();
}

// ==================================================
// QUANTITY CONTROLS
// ==================================================

function increaseQuantity(productIndex) {
  const item = orderList.find(
    entry => entry.productIndex === productIndex
  );

  if (!item) return;

  item.quantity++;

  saveCart();
  updateCart();
}

function decreaseQuantity(productIndex) {
  const item = orderList.find(
    entry => entry.productIndex === productIndex
  );

  if (!item) return;

  item.quantity--;

  if (item.quantity <= 0) {
    orderList = orderList.filter(
      entry => entry.productIndex !== productIndex
    );
  }

  saveCart();
  updateCart();
}

function removeFromOrder(productIndex) {
  orderList = orderList.filter(
    item => item.productIndex !== productIndex
  );

  saveCart();
  updateCart();
}

// ==================================================
// DISPLAY CART
// ==================================================

function updateCart() {
  if (!cartItems) return;

  const totalQuantity = orderList.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (cartCount) {
    cartCount.textContent = totalQuantity;
  }

  cartItems.replaceChildren();

  if (!orderList.length) {
    const message = document.createElement("p");

    message.className = "empty-cart-message";
    message.textContent =
      "Your order list is empty. Add products to get started.";

    cartItems.appendChild(message);
    return;
  }

  orderList.forEach(item => {
    const product = products[item.productIndex];

    if (!product) return;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    const details = document.createElement("div");
    details.className = "cart-item-details";

    const title = document.createElement("h4");
    title.textContent = getProductTitle(product);

    const information = document.createElement("p");
    information.textContent = getProductDetails(product);

    details.append(title, information);

    const controls = document.createElement("div");
    controls.className = "cart-item-controls";

    const minus = document.createElement("button");

    minus.type = "button";
    minus.className = "quantity-btn";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Decrease quantity");

    minus.addEventListener("click", () => {
      decreaseQuantity(item.productIndex);
    });

    const quantity = document.createElement("span");

    quantity.className = "cart-quantity";
    quantity.textContent = item.quantity;

    const plus = document.createElement("button");

    plus.type = "button";
    plus.className = "quantity-btn";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Increase quantity");

    plus.addEventListener("click", () => {
      increaseQuantity(item.productIndex);
    });

    const remove = document.createElement("button");

    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "Remove";

    remove.addEventListener("click", () => {
      removeFromOrder(item.productIndex);
    });

    controls.append(minus, quantity, plus, remove);

    cartItem.append(details, controls);

    cartItems.appendChild(cartItem);
  });
}

// ==================================================
// PRODUCT CARD
// ==================================================

function createProductCard(product) {
  const card = document.createElement("article");

  card.className = "product-card";
  card.tabIndex = 0;

  // PRODUCT IMAGE

  const imageWrapper = document.createElement("div");

  imageWrapper.className = "product-image";

  const image = document.createElement("img");

  image.alt = getProductTitle(product);
  image.loading = "lazy";

  // IMAGE ERROR HANDLING

  image.addEventListener("error", () => {
    console.warn(
      "Product image not found:",
      product.image
    );

    image.removeAttribute("src");
    image.alt = "Product image unavailable";

  }, { once: true });

  image.src = getProductImage(product);

  imageWrapper.appendChild(image);

  // PRODUCT INFORMATION

  const information = document.createElement("div");

  information.className = "product-info";

  const category = document.createElement("span");

  category.className = "product-category";
  category.textContent = product.category || "";

  const title = document.createElement("h3");

  title.textContent = getProductTitle(product);

  const description = document.createElement("p");

  description.className = "product-description";

  description.textContent =
    product.description ||
    "Contact us for product details and pricing.";

  const details = document.createElement("p");

  details.className = "product-details";
  details.textContent = getProductDetails(product);

  // ADD TO ORDER BUTTON

  const addButton = document.createElement("button");

  addButton.type = "button";
  addButton.className = "add-to-cart";
  addButton.textContent = "Add to Order List";

  addButton.addEventListener("click", event => {
    event.stopPropagation();
    addToOrder(product);
  });

  information.append(
    category,
    title,
    description,
    details,
    addButton
  );

  card.append(imageWrapper, information);

  card.addEventListener("click", () => {
    addToOrder(product);
  });

  card.addEventListener("keydown", event => {
    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target === card
    ) {
      event.preventDefault();
      addToOrder(product);
    }
  });

  return card;
}

// ==================================================
// RENDER PRODUCTS
// ==================================================

function renderProducts() {
  if (!productGrid) return;

  productGrid.replaceChildren();

  filteredProducts.forEach(product => {
    productGrid.appendChild(
      createProductCard(product)
    );
  });

  if (resultCount) {
    resultCount.textContent =
      filteredProducts.length + " products found";
  }

  if (emptyState) {
    emptyState.hidden = filteredProducts.length > 0;
  }
}

// ==================================================
// SEARCH AND FILTER
// ==================================================

function applyFilters() {
  const searchTerm = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  const category = categoryFilter
    ? categoryFilter.value
    : "";

  const brand = brandFilter
    ? brandFilter.value
    : "";

  filteredProducts = products.filter(product => {

    const searchableText = [
      product.name,
      product.category,
      product.brand,
      product.size,
      product.partName,
      product.partNumber,
      product.description,
      product.voltage
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      !searchTerm ||
      searchableText.includes(searchTerm);

    const matchesCategory =
      !category ||
      product.category === category;

    const matchesBrand =
      !brand ||
      product.brand === brand;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesBrand
    );
  });

  renderProducts();
}

if (searchInput) {
  searchInput.addEventListener("input", applyFilters);
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", applyFilters);
}

if (brandFilter) {
  brandFilter.addEventListener("change", applyFilters);
}

if (clearFiltersButton) {
  clearFiltersButton.addEventListener("click", () => {

    if (searchInput) searchInput.value = "";
    if (categoryFilter) categoryFilter.value = "";
    if (brandFilter) brandFilter.value = "";

    applyFilters();
  });
}

// ==================================================
// BATTERY FINDER
// ==================================================

function renderBatteryBrands() {
  if (!brandChoices) return;

  brandChoices.replaceChildren();

  getBatteryBrands().forEach(brand => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "finder-choice";
    button.textContent = brand;

    if (selectedBatteryBrand === brand) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      selectedBatteryBrand = brand;

      renderBatteryBrands();
      renderBatterySizes();
    });

    brandChoices.appendChild(button);
  });
}

function renderBatterySizes() {
  if (!sizeChoices) return;

  sizeChoices.replaceChildren();

  if (!selectedBatteryBrand) {
    if (sizeSection) sizeSection.hidden = true;
    return;
  }

  const matchingProducts = products.filter(product =>
    isBattery(product) &&
    product.brand === selectedBatteryBrand
  );

  const sizes = getUniqueValues(
    matchingProducts.map(product => product.size)
  );

  if (sizeSection) {
    sizeSection.hidden = false;
  }

  if (selectedBrandLabel) {
    selectedBrandLabel.textContent =
      "Available sizes for " + selectedBatteryBrand;
  }

  sizes.forEach(size => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "finder-choice";
    button.textContent = size;

    button.addEventListener("click", () => {

      const matchingProduct = matchingProducts.find(
        product => product.size === size
      );

      if (matchingProduct) {
        addToOrder(matchingProduct);
      }
    });

    sizeChoices.appendChild(button);
  });
}

function resetBatteryFinder() {
  selectedBatteryBrand = "";

  if (sizeSection) {
    sizeSection.hidden = true;
  }

  if (selectedBrandLabel) {
    selectedBrandLabel.textContent = "";
  }

  if (sizeChoices) {
    sizeChoices.replaceChildren();
  }

  renderBatteryBrands();
}

if (resetFinderButton) {
  resetFinderButton.addEventListener(
    "click",
    resetBatteryFinder
  );
}

// ==================================================
// SHOW ALL PRODUCTS
// ==================================================

if (showAllProductsButton) {
  showAllProductsButton.addEventListener("click", () => {

    if (searchInput) searchInput.value = "";
    if (categoryFilter) categoryFilter.value = "";
    if (brandFilter) brandFilter.value = "";

    filteredProducts = [...products];

    renderProducts();
  });
}

// ==================================================
// SPARE PARTS FINDER
// ==================================================

function renderSpareBrands() {
  if (!spareBrandChoices) return;

  spareBrandChoices.replaceChildren();

  getSpareBrands().forEach(brand => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "finder-choice";
    button.textContent = brand;

    if (selectedSpareBrand === brand) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {

      selectedSpareBrand = brand;

      renderSpareBrands();
      renderSpareParts();
    });

    spareBrandChoices.appendChild(button);
  });
}

function renderSpareParts() {
  if (!sparePartChoices) return;

  sparePartChoices.replaceChildren();

  if (!selectedSpareBrand) {
    if (sparePartSection) {
      sparePartSection.hidden = true;
    }

    return;
  }

  const matchingProducts = products.filter(product =>
    isSparePart(product) &&
    product.brand === selectedSpareBrand
  );

  if (sparePartSection) {
    sparePartSection.hidden = false;
  }

  if (selectedSpareBrandLabel) {
    selectedSpareBrandLabel.textContent =
      "Available parts for " + selectedSpareBrand;
  }

  if (spareResultsLabel) {
    spareResultsLabel.textContent = "IN STOCK";
  }

  matchingProducts.forEach(product => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "finder-choice spare-part-choice";

    button.textContent =
      product.partName || getProductTitle(product);

    button.addEventListener("click", () => {
      addToOrder(product);
    });

    sparePartChoices.appendChild(button);
  });
}

function resetSpareFinder() {
  selectedSpareBrand = "";

  if (sparePartSection) {
    sparePartSection.hidden = true;
  }

  if (selectedSpareBrandLabel) {
    selectedSpareBrandLabel.textContent = "";
  }

  if (spareResultsLabel) {
    spareResultsLabel.textContent = "";
  }

  if (sparePartChoices) {
    sparePartChoices.replaceChildren();
  }

  renderSpareBrands();
}

if (resetSpareFinderButton) {
  resetSpareFinderButton.addEventListener(
    "click",
    resetSpareFinder
  );
}

// ==================================================
// WHATSAPP ORDER
// ==================================================

function sendOrderToWhatsApp() {

  if (orderList.length === 0) {
    alert(
      "Your order list is empty. Please add products first."
    );

    return;
  }

  const shop = retailerName
    ? retailerName.value.trim()
    : "";

  const town = retailerTown
    ? retailerTown.value.trim()
    : "";

  if (!shop) {
    alert("Please enter your shop name.");

    if (retailerName) retailerName.focus();

    return;
  }

  if (!town) {
    alert("Please enter your town or district.");

    if (retailerTown) retailerTown.focus();

    return;
  }

  let message =
    "NBA TRADERS BATTERY HOUSE & AUTO PARTS\n";

  message += "NEW ORDER\n\n";

  message += "Shop Name: " + shop + "\n";

  message += "Town / District: " + town + "\n\n";

  message += "ORDER DETAILS\n";

  message += "--------------------------\n";

  orderList.forEach((item, index) => {

    const product = products[item.productIndex];

    if (!product) return;

    message +=
      "\n" +
      (index + 1) +
      ". " +
      getProductTitle(product);

    message +=
      "\nBrand: " +
      (product.brand || "N/A");

    if (product.size) {
      message += "\nSize: " + product.size;
    }

    if (product.partName) {
      message += "\nPart: " + product.partName;
    }

    if (product.voltage) {
      message += "\nVoltage: " + product.voltage;
    }

    if (product.partNumber) {
      message += "\nPart Number: " + product.partNumber;
    }

    message += "\nQuantity: " + item.quantity + "\n";
  });

  const totalQuantity = orderList.reduce(
    (total, item) => total + item.quantity,
    0
  );

  message += "\n--------------------------\n";

  message += "Total Quantity: " + totalQuantity;

  message += "\n\nThank you!";

  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
}

if (sendOrderButton) {
  sendOrderButton.addEventListener(
    "click",
    sendOrderToWhatsApp
  );
}

// ==================================================
// INITIALIZE WEBSITE
// ==================================================

function initializeWebsite() {

  populateCatalogueFilters();

  filteredProducts = [...products];

  renderProducts();

  renderBatteryBrands();
  renderBatterySizes();

  renderSpareBrands();
  renderSpareParts();

  updateCart();

  if (cartDrawer) {
    cartDrawer.setAttribute("aria-hidden", "true");
  }

  if (drawerBackdrop) {
    drawerBackdrop.hidden = true;
  }
}

initializeWebsite();
