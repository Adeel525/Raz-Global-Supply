# Raz Global Supply — Website prototype

A responsive, static corporate website prototype for Raz Global Supply. It uses plain HTML, CSS and JavaScript and includes an original generated port/logistics hero image.

## Preview locally

Open `index.html` in a browser. For a local server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before production launch

1. Replace the generic email form behavior with the company's real monitored email address or a secure form endpoint (the current form opens a mail client using `mailto:`).
2. Add the legal company name, registered address, business email, phone number and jurisdiction-specific legal disclosures.
3. Add real product categories and inventory only after confirming the actual product range. No unsupported product claims, certifications, shipping promises or trade statistics are included.
4. For future e-commerce, add a product catalogue, inventory management, cart, checkout, payment provider, tax/shipping rules, order emails, returns policy and admin workflow. These require a backend and are not implemented in this static prototype.
5. Configure domain, hosting, HTTPS, analytics and search-engine metadata.

## Files

- `index.html` — page structure and copy
- `styles.css` — responsive visual system
- `script.js` — mobile navigation and enquiry interaction
- `assets/hero-port.png` — original generated hero image
