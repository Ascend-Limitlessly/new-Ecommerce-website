# Walk Man — Footwear E-commerce Website

A complete front-end e-commerce website for **Walk Man**, a footwear shop selling shoes, slippers and leather belts for men, women and kids. It includes a customer storefront and a store-owner admin panel.

Designed and developed by **[Ascend Limitlessly](https://ascendlimitlessly.in)**, Chennai.

---

## Features

### Storefront
- **Homepage** with an auto-playing hero slider, shop-by-category cards, animated delivery/returns/payment strip, brand marquee, product grids and an auto-sliding store gallery
- **Shop pages** for Men, Women and Kids with filters (category, gender, size, colour, price, discount), sorting, live search and pagination
- **Product page** with photo gallery and zoom, colour and size selection, quantity picker, Buy Now and Add to Cart
- **Cart** with quantity controls, coupon codes, free-delivery progress bar and Cash on Delivery checkout
- **Wishlist**, plus **Login / Sign Up** with form validation
- Cart and wishlist counts shared across every page
- Fully responsive, tested at 320px phone width up to large desktop screens

### Admin panel (`admin.html`)
- **Dashboard** with sales, orders, revenue, top category, sales chart, top products, inventory alerts, recent orders and quick actions
- **Products**: add and edit products, variants (size, colour, SKU, stock), images and pricing
- **Categories and brands** management
- **Orders**: status updates, printable invoices and cancellations that restore stock
- **Customers**: order history, total spent, notes and blocking
- **Coupons and offers**: percentage, flat and free-shipping coupons with limits and expiry dates
- **Inventory alerts** for low and out-of-stock sizes, with quick restocking
- **Shipping settings**: delivery zones, charges, free-shipping limit and Cash on Delivery
- **Reports** with CSV and Excel export
- **Staff and roles** with per-section permissions
- Global search, notifications and a resizable sidebar

---

## Tech stack

- HTML5, CSS3 and vanilla JavaScript (no framework or build step)
- Google Fonts: Poppins and Inter
- [SheetJS](https://sheetjs.com) for Excel export (loaded from a CDN only when needed)
- Browser `localStorage` for the cart, wishlist and admin data

---

## Project structure

```
walkman-website/
├── index.html        Homepage
├── men.html          Men's shop page
├── women.html        Women's shop page
├── kids.html         Kids' shop page
├── product.html      Product detail page
├── cart.html         Cart and checkout
├── wishlist.html     Wishlist
├── login.html        Login / Sign Up
├── admin.html        Store admin panel
├── admin.js          Admin panel logic
├── catalog.js        Product catalogue data
├── common.js         Shared header, cart and wishlist logic
├── listing.js        Shop page filters, sorting and grid
├── header.css        Shared header styles
├── listing.css       Shop page styles
├── pages.css         Product, cart, wishlist and login styles
├── walkman-logo.png  Brand logo
└── img/              Product, banner and category images
```

---

## Run locally

No installation is needed. Open `index.html` in any modern browser.

To serve it locally instead:

```bash
npx serve .
```

## Deploy

Because it's a static site, it can be hosted on Vercel, Netlify or GitHub Pages without any build settings. Upload the folder as it is, with `index.html` at the root.

---

## Notes

- This is a **front-end demo**. Products, prices, ratings, orders and customers are sample data.
- Cart, wishlist, accounts and admin data are saved only in the visitor's own browser. A production store needs a backend (for example Django REST Framework or Node.js) with a database, secure authentication and a payment gateway.
- Brand names shown on the site are trademarks of their respective owners.

---

© 2026 Walk Man. Designed and developed by Ascend Limitlessly.
