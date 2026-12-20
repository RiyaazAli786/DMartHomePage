# DMart India — Homepage & Navigation Clone

A responsive, multi-page corporate and storefront web application inspired by [dmartindia.com](https://www.dmartindia.com/), built with semantic HTML5, modern CSS3, and vanilla JavaScript.

**Live Demo:** https://dmart-india-clone.vercel.app

---

## Key Features

- **Brand-Accurate Header & Sticky Navigation:** DMart green (`#056839`) and red (`#e31e24`) branding, top utility bar, responsive mobile drawer toggle, and active page highlighting.
- **Hero & Value Proposition:** Everyday Low Prices (EDLP) showcase with store count, category count, and quick CTAs.
- **Quick Partner & Career Portals:** Direct cards for **New Suppliers**, **Landlords**, and **Careers**.
- **All 16 Store Categories with Live Search:**
  - Grocery & Staples, Daily Essentials, Dairy & Frozen, DMart Brands, Home & Personal Care, Bed & Bath, Home Appliances, Crockery, Footwear, Luggage, Toys & Games, Plastic Containers, Kid's Apparel, Women's Apparel, Men's Apparel, and Fruits & Vegetables.
  - Real-time keyword filtering on both the homepage and the dedicated Categories page.
- **Complete Multi-Page Navigation (10 Sub-Pages):**
  - `About Us`, `Categories`, `Social Outreach`, `Partner with Us` (Suppliers, Tuesday Walk-ins, Vendor Mela & Landlord submission forms), `Careers`, `Feedback`, `Investor Relations`, `Privacy Policy`, `Terms of Use`, and `Sitemap`.
- **Official-Style Footer:** Quick links, business/investor links, CIN details, and customer security advisory.

---

## Folder Structure

```text
dmart-clone/
├── index.html                  # Main homepage
├── css/
│   └── styles.css              # Global layout, responsive grids, and page styles
├── js/
│   └── script.js               # Category search/filter, mobile nav toggle, form handling
├── pages/
│   ├── about.html              # Company overview & core retail pillars
│   ├── categories.html         # Filterable 16-category directory
│   ├── social-outreach.html    # CSR & community initiatives
│   ├── partner.html            # Supplier, Vendor Mela & Landlord inquiry forms
│   ├── careers.html            # Hiring functions & culture
│   ├── feedback.html           # Customer/vendor/employee feedback form
│   ├── investor-relations.html # Corporate info & disclosures
│   ├── privacy.html            # Privacy policy
│   ├── terms.html              # Terms of use
│   └── sitemap.html            # Full page directory
└── README.md                   # Project documentation
```

---

## Tech Stack

- **HTML5:** Semantic structure, accessible landmarks, and SVG favicon
- **CSS3:** CSS custom properties, Grid & Flexbox, sticky header, responsive breakpoints (`960px`, `780px`, `520px`)
- **JavaScript (ES6+):** Dynamic category rendering, real-time filtering, mobile menu state, and interactive form feedback

---

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/RiyaazAli786/DMartHomePage.git
   cd DMartHomePage
   ```
2. Open `index.html` directly in your browser, or start a local static server:
   ```bash
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

---

## Author

- **Riyaaz Ali** — [@RiyaazAli786](https://github.com/RiyaazAli786)
