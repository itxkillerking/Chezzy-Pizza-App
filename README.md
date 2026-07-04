# 🍕 Chezzy Pizza Store

A modern, responsive Pizza Ordering application built with React. Browse handcrafted pizzas, customize your order, and checkout — all powered by a real API.

## ✨ Features

- **Real API Integration** — Fetches live pizza data from a REST API
- **Browse Menu** — View all pizzas with images, ingredients, and prices
- **Search & Filter** — Find pizzas by name or filter by category
- **Pizza Details** — View full details, ingredients, and add to cart
- **Shopping Cart** — Add, remove, update quantities, and view totals
- **Checkout** — Customer form with order submission to a real API
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Empty States** — Friendly messages for empty cart, no results, 404

## 🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI library |
| Vite | Build tool & dev server |
| React Router | Client-side routing |
| React Icons | Icon library |
| Context API | Global state (cart) |
| Vanilla CSS | Styling with custom properties |

## 📁 Folder Structure

```
src/
├── assets/            # Images and icons
├── components/        # Reusable UI components
│   ├── Button/        # Reusable button (primary, secondary, outline, danger)
│   ├── Navbar/        # Navigation with cart badge & mobile menu
│   ├── Hero/          # Homepage hero section
│   ├── PizzaCard/     # Pizza display card
│   ├── SearchBar/     # Search input
│   ├── CategoryFilter/# Category pill buttons
│   ├── Loader/        # Loading spinner
│   ├── ErrorMessage/  # Error display with retry
│   ├── CartItem/      # Single cart item row
│   ├── CartSummary/   # Cart totals & actions
│   └── Footer/        # Site footer
├── pages/             # Route-level page components
│   ├── Home/          # Landing page with hero & featured pizzas
│   ├── Menu/          # Full menu with search & filter
│   ├── PizzaDetails/  # Single pizza detail view
│   ├── Cart/          # Shopping cart
│   ├── Checkout/      # Order form & summary
│   └── NotFound/      # 404 page
├── context/           # React Context (CartContext)
├── services/          # API service layer
├── hooks/             # Custom React hooks
├── routes/            # Route configuration
├── utils/             # Helper functions
├── data/              # Static data (categories)
├── App.jsx            # Root component
├── main.jsx           # Entry point
└── index.css          # Global styles & design tokens
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/itxkillerking/Chezzy-Pizza-App.git

# Navigate to the project
cd chezzy-pizza-store

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

## 🌐 API

This project uses the [React Fast Pizza API](https://react-fast-pizza-api.onrender.com/api):

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/menu` | GET | Fetch all pizzas |
| `/api/order` | POST | Place a new order |

> **Note:** The API is hosted on Render's free tier. The first request may take ~30 seconds if the server is cold-starting.

## 📚 React Concepts Used

- Functional Components & Props
- useState & useEffect Hooks
- Custom Hooks (usePizzas)
- Context API for Global State
- React Router (NavLink, useParams, useNavigate)
- Controlled Components (forms, search)
- Conditional Rendering
- List Rendering with Keys
- Component Composition
- CSS Modules Pattern (co-located styles)

## 🔮 Future Improvements

- [ ] Add user authentication
- [ ] Order history / tracking page
- [ ] Pizza customization (size, toppings)
- [ ] Dark mode toggle
- [ ] Persist cart in localStorage
- [ ] Unit tests with Vitest
- [ ] Deploy to Vercel / Netlify
- [ ] Add animations with Framer Motion

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
