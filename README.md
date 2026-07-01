# E-commerce Store — Square 1 AI starter

**Part of [Square 1 AI](https://square1-tutor.vercel.app) · Full Stack Development · Project 5.**

🛠️ **Full-stack project.** This repo provides the project scaffold, function stubs, and contract tests. Read the full brief on Square 1 for guidance.

MIT licensed — fork it, build on it, put it in your portfolio.

---

# P05 — E-commerce Store

Build a full-stack e-commerce store using Next.js, Stripe for payments, and Supabase for the database.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── lib/
│   ├── products.js    — Product retrieval from Supabase
│   ├── cart.js        — Cart management (add, get, remove)
│   ├── checkout.js    — Stripe checkout integration
│   └── supabase.js    — Supabase client configuration
└── app/
    └── page.js        — Main storefront page
```
