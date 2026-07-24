# The Spice Garden — Restaurant Website

A complete, production-ready marketing and reservations website built for **The Spice Garden**, a premium family restaurant in Bengaluru serving Indian, Chinese, and Continental cuisine. Delivered as a real client project: 14 handwritten HTML pages, a modular CSS system, and vanilla JavaScript — no frameworks, no build step.

**Design language: "The Spice Trail"** — a warm fine-dining palette drawn from the spice rack itself (turmeric gold, chilli red, cardamom green, roasted tamarind-black), paired with Playfair Display / Mulish / Space Mono typography and a scattered spice-dust motif used throughout as a decorative texture.

---

## 1. Project Overview

| | |
|---|---|
| **Client** | The Spice Garden |
| **Tagline** | Authentic Flavors. Memorable Experiences. |
| **Industry** | Premium family restaurant — Indian, Chinese &amp; Continental cuisine |
| **Location** | 45, Residency Road, Bengaluru, Karnataka 560025 |
| **Goal** | Increase table reservations, improve online visibility, showcase food, and convert visitors into guests |
| **Stack** | HTML5, CSS3 (custom properties, no framework), vanilla JavaScript (ES6) |
| **Pages** | 14 |
| **Status** | Ready to deploy — open `index.html` directly, no build step required |

---

## 2. Features

**Pages** — Home, About, Menu, Reservations, Gallery, Events &amp; Catering, Testimonials, Blog, individual Blog Post, FAQ, Contact, 404, Privacy Policy, Terms &amp; Conditions.

**UI/UX**
- Sticky glass-blur navigation, transparent-over-hero on the homepage, with active-link highlighting
- Loading screen with brand mark
- Dark mode toggle
- Animated hero background slider with dot navigation and scroll cue
- Scrolling "Today's Special / Weekend Offer" marquee banner
- Animated stat counters, scroll-reveal on every section
- Glassmorphic floating cards, gradient CTA banners, premium rounded dish cards, soft elevation shadows
- Back-to-top button, floating WhatsApp + Call buttons
- Reservation confirmation popup modal

**Menu**
- Eight categories: Starters, Soups, Main Course, Biryani, Pizza, Pasta, Desserts, Beverages
- Every dish card includes image, name, description, price, veg/non-veg mark, popular badge, and a chilli-pepper spice-level indicator
- Live search across dish name and description, plus category filter pills

**Reservation System (Frontend)**
- Full booking form: name, mobile, email, date, time, guests, occasion, seating preference, special instructions
- Real-time client-side validation (name pattern, 10-digit mobile, email format, future-date check, required seating choice)
- Animated confirmation modal summarising the booking on submit

**Gallery**
- Six categories (Food, Interior, Outdoor Seating, Events, Chef, Desserts) with filter pills
- Masonry-style grid, hover-zoom, lazy-loaded images
- Lightbox with keyboard (Esc / arrow key) and button navigation

**Events &amp; Catering**
- Dedicated cards for birthday parties, wedding receptions, corporate events, family functions, outdoor catering, and anniversaries
- Inquiry call-to-action banner routing to the Contact page

**Testimonials**
- Auto-advancing review slider with manual prev/next + dot controls
- Additional Google-review-style mini card grid with star ratings and photos

**FAQ**
- Accordion interaction (single-open behaviour)
- Live search across all questions and answers

**Forms**
- Contact form with validation (name, phone, email, message) and inline success message
- Newsletter subscribe form in the footer on every page

**SEO**
- Unique title, meta description, and meta keywords per page
- Open Graph + Twitter Card tags
- Canonical URLs
- `Restaurant` Schema.org JSON-LD (address, hours, cuisine, price range, aggregate rating)
- `robots.txt` and `sitemap.xml`
- Semantic HTML5, one `<h1>` per page, logical heading order, descriptive `alt` text

**Accessibility**
- Skip-to-content link, visible focus states, ARIA labels on icon-only controls and form fields
- Keyboard-operable nav, accordion, lightbox, and sliders
- `prefers-reduced-motion` support disables non-essential animation

---

## 3. Tech Stack

- **HTML5** — semantic markup, no templating engine
- **CSS3** — `variables.css` (design tokens) → `style.css` (components) → `animations.css` (keyframes/reveal) → `responsive.css` (breakpoints), loaded in that cascade order
- **JavaScript (ES6)**, split by responsibility:
  - `main.js` — navigation, dark mode, loading screen, counters, typing effect
  - `scroll.js` — scroll-reveal, parallax, smooth scroll, back-to-top, active nav highlight
  - `slider.js` — hero background slider and testimonials slider
  - `menu.js` — menu search and category filters
  - `gallery.js` — gallery category filter, lightbox, lazy loading
  - `faq.js` — FAQ accordion and live search
  - `form.js` — reservation form validation + confirmation modal, contact form, newsletter

No React, no Bootstrap, no Tailwind, no external JS frameworks. Google Fonts (Playfair Display, Mulish, Space Mono) are the only external dependency, loaded via `<link>`.

---

## 4. Folder Structure

```
restaurant-business-website/
├── index.html
├── about.html
├── menu.html
├── reservation.html
├── gallery.html
├── events.html
├── testimonials.html
├── blog.html
├── blog-post.html
├── faq.html
├── contact.html
├── 404.html
├── privacy-policy.html
├── terms.html
├── robots.txt
├── sitemap.xml
├── css/
│   ├── variables.css
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── scroll.js
│   ├── slider.js
│   ├── menu.js
│   ├── gallery.js
│   ├── faq.js
│   └── form.js
├── images/        # placeholder food & venue photography (see Customization)
├── icons/         # favicon.svg
├── assets/        # reserved for downloadable menus, PDFs, etc.
└── README.md
```

---

## 5. Installation

No build tools, package manager, or server required.

```bash
# 1. Download / clone the project
# 2. Open the site directly in a browser
open restaurant-business-website/index.html      # macOS
start restaurant-business-website\index.html     # Windows
```

For a local dev server with live paths (recommended for testing forms and relative links):

```bash
cd restaurant-business-website
python3 -m http.server 8080
# then visit http://localhost:8080
```

---

## 6. Customization

- **Photography** — `images/` currently ships with generated brand-toned placeholders (labelled by dish/purpose) so the site renders fully out of the box. Swap in real food and venue photography at the same filenames and aspect ratios before launch.
- **Brand palette & type** — every colour, font, spacing, and radius value lives in `css/variables.css`. Change a token once and it cascades through the whole site.
- **Business details** — name, address, phone, email, and hours appear in the header/footer of every page and in the JSON-LD block in `index.html`; update those in one pass with find-and-replace.
- **Menu content** — each dish is a self-contained `.dish-card` block with `data-name` / `data-desc` attributes used by the search — duplicate a card and edit the text, image, and price to add new dishes.
- **Reservation time slots** — edit the `<option>` list inside the time `<select>` in `reservation.html` to match your actual seating schedule.
- **Dark mode default** — toggled by `main.js`; change the default state by adding `dark-mode` to `<body class="">` on load if you want dark as the default theme.

---

## 7. Deployment

Works on any static host:

- **Netlify / Vercel** — drag-and-drop the `restaurant-business-website` folder, or connect the Git repo; no build command needed.
- **GitHub Pages** — push to a repo, enable Pages on the `main` branch root.
- **Traditional hosting (cPanel, etc.)** — upload the contents of `restaurant-business-website/` to `public_html/` via FTP/SFTP.

Before going live: update `robots.txt` / `sitemap.xml` / canonical URLs / OG image URL if the production domain differs from `www.thespicegarden.in`, connect the reservation and contact forms to a backend (see below), and replace placeholder imagery.

---

## 8. SEO Checklist (already implemented)

- [x] Unique `<title>` and meta description per page
- [x] Open Graph + Twitter Card tags
- [x] Canonical URL per page
- [x] `Restaurant` Schema.org JSON-LD with cuisine, hours, and rating
- [x] `robots.txt` + `sitemap.xml`
- [x] Semantic headings, descriptive alt text, accessible landmarks

---

## 9. Future Improvements

- Wire the reservation and contact forms to a backend, booking system, or CRM (e.g. a serverless function, OpenTable/Dineout-style API, or email service) — currently client-side validated only, with no data persisted
- Add real-time table availability instead of a static time-slot list
- Integrate a live Google Reviews / Zomato widget alongside the testimonials slider
- Add an online ordering / delivery integration for takeaway orders
- Add multi-language support (Kannada/Hindi) for a broader local audience
- Add a downloadable PDF menu in `assets/` for offline sharing

---

## 10. Screenshots Placeholder

_Add screenshots of the following once the site is live, for the portfolio/case study write-up:_

- [ ] Home — hero slider + offer marquee
- [ ] Home — dark mode toggled on
- [ ] Menu — category filter + search in use
- [ ] Reservation — form validation and success modal
- [ ] Gallery — filter + lightbox open
- [ ] Testimonials — review slider in motion
- [ ] Events & Catering — card grid
- [ ] Mobile view — nav menu open

---

## 11. License

Delivered as a client work-for-hire project. All rights to the "The Spice Garden" brand, copy, and photography belong to the client upon final payment. The underlying code structure may be reused as a portfolio template with business-specific content removed.

## 12. Author

Designed and developed as a freelance web project — UI/UX Design, Full Stack Development, and SEO by the delivering developer/agency.
