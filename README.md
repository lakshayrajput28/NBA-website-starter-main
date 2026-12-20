# Monozone website starter

A no-cost-to-start static product catalogue built with HTML, CSS and vanilla JavaScript.

## Included
- Responsive catalogue layout
- Product search by name, category, brand and part number
- Category and brand filters
- Order basket with quantity controls
- WhatsApp quotation request (retailer name, town, products and quantities)
- No public wholesale prices

## Before publishing
1. Open `app.js` and replace `91XXXXXXXXXX` with the Monozone WhatsApp number (country code + digits only).
2. Replace demo products in `products.js` with real, verified product information.
3. Add product photos in an `images` folder and set each product's `image` to e.g. `images/MZ-BS-001.jpg`.
4. Check every part number, brand, product description and vehicle compatibility. Do not guess compatibility.
5. Test the order basket and WhatsApp message on a phone.

## Run locally
Open `index.html` in a browser. For a better local development workflow, use VS Code with the Live Server extension.

## Update products
Edit `products.js`. Each product should have a unique `id` and a unique or correctly assigned `partNumber`.
Example:
```js
{
  id: "MZ0100",
  name: "Brake Shoe Set",
  partNumber: "MZ-BS-001",
  category: "Braking",
  brand: "Monozone",
  image: "images/MZ-BS-001.jpg",
  description: "Compatible models: add only after confirming"
}
```

## Suggested product data fields for the future database
- product_id (primary key)
- sku / part_number (unique)
- product_name
- category_id
- brand_id
- description
- image_url
- compatibility_notes
- is_active
- created_at / updated_at

Keep supplier costs, purchase rates, retailer-specific prices, stock counts, margins, credit limits and payment records private. This starter does not contain a secure admin login or live inventory backend.

## Suggested free hosting
- GitHub Pages: publish the static site from a GitHub repository.
- Cloudflare Pages: connect a repository and deploy the static site.

The starter has no server-side database. Do not collect sensitive customer/payment data through this public site until you add a secure backend and privacy controls.
