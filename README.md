# FashionVista

A storefront landing page for a fashion brand, with an animated hero and a working cart.

**[Live demo](https://muhammadhussain29.github.io/E-Commerce-with-React/)**

![FashionVista page from top to bottom](preview/preview_image.jpg)

## Features

- Hero slider with text, image and shape animations made with GSAP
- Navbar that hides on scroll down and returns on scroll up
- Cart with quantities, totals and removal
- Product cards, blog previews, customer testimonials and an FAQ
- Works on phones and desktops

This is a front-end demo. The cart lasts until the page is reloaded, there is no checkout, and the products, reviews and figures are sample content.

## Built with

React 18, Vite, Tailwind CSS, GSAP and React Icons.

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/muhammadhussain29/E-Commerce-with-React.git
cd E-Commerce-with-React
npm install
npm run dev
```

Vite prints the address, usually `http://localhost:5173/E-Commerce-with-React/`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist` |
| `npm run preview` | Serves the build |
| `npm run lint` | Runs ESLint |
| `npm run deploy` | Builds and publishes to GitHub Pages |

## Project structure

```
src/
├── assets/images/      Hero and product images
├── components/
│   ├── layout/         Navbar and footer
│   ├── home/           The sections of the page and their cards
│   └── cart/           The cart panel
├── data/content.js     All text, products and reviews
├── hooks/useCart.js    Cart items and totals
└── pages/Home.jsx
```

## Author

[Muhammad Hussain](https://www.linkedin.com/in/muhammad-hussain-mughal-213069248/)
