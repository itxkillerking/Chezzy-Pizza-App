# Chezzy Pizza Store

## Project Overview

Chezzy Pizza Store is a pizza ordering web app I built using React and Vite. It lets users browse a menu of pizzas, search by name, filter by category, view details for any pizza, add items to a shopping cart, and go through a checkout process.

The pizza data comes from a real REST API, not hardcoded JSON. When you open the app, it fetches live data from the server, which makes it feel more like a real-world project rather than just a static demo.

---

## Why I Built This Project

I built this project to get hands-on practice with React. Reading docs and watching tutorials is helpful, but actually building something from scratch forces you to understand how things work together.

Through this project I practiced:

- Breaking a UI into components
- Passing data between components using props
- Managing state with useState and useEffect
- Setting up client-side routing with React Router
- Sharing global state across the app using Context API
- Fetching data from an external API
- Writing reusable components that work in different places

The goal was not just to make something that works, but to write clean code with a proper folder structure — something I can show in my portfolio and talk about in interviews.

---

## Tech Stack

**React** — The main library for building the UI. Everything is built with functional components and hooks.

**Vite** — The build tool and dev server. I chose Vite over Create React App because it's faster and more modern. Hot reload is almost instant.

**JavaScript** — Plain JavaScript, no TypeScript. I wanted to focus on React concepts without adding type complexity.

**React Router** — Handles page navigation. Users can move between Home, Menu, Cart, Checkout, and Pizza Details pages without full page reloads.

**Context API** — Used for the shopping cart. Since cart data is needed across multiple pages (Navbar badge, Cart page, Checkout), I used Context to share it globally instead of passing props through every level.

**CSS** — Vanilla CSS with custom properties (CSS variables). Each component has its own CSS file that sits right next to it. No Tailwind or CSS frameworks.

**Fetch API** — For making HTTP requests to the pizza API. All fetch calls are inside a dedicated service file so components stay clean.

---

## Project Features

### Home Page

The landing page has a hero section at the top with a headline and call-to-action buttons. Below that, there's a "People's Favorites" section showing 6 popular pizzas. There's also a link to view the full menu.

### Menu

The full menu page shows all the pizzas from the API in a grid layout. Each pizza is displayed as a card with its image, name, ingredients, and price.

### Search

There's a search bar at the top of the Menu page. As you type, the pizza list filters in real-time to show only the ones matching your search. It searches by pizza name.

### Category Filter

Next to the search bar, there are category pills — All, Classic, Chicken, Vegetarian, Seafood, and Special. Clicking one filters the menu to show only pizzas in that category. Search and category filter work together.

### Pizza Details

Clicking on any pizza card takes you to a detail page. It shows a larger image, the full list of ingredients, the price, and a quantity selector. You can pick how many you want and add them to your cart. If a pizza is sold out, the button is disabled.

### Shopping Cart

The cart page lists everything you've added. For each item, you can increase or decrease the quantity, or remove it completely. There's a summary section showing the total items and total price. If the cart is empty, it shows a friendly message with a link to the menu.

### Checkout

The checkout page has a form for your name, phone number, and delivery address. On the side, it shows a summary of your order. When you hit "Place Order", it sends the order to the real API. The button shows the total price and disables while the request is in progress.

### Responsive Design

The layout works on desktop, tablet, and mobile. The pizza grid goes from 3 columns to 2 to 1 depending on screen size. The navbar has a hamburger menu on mobile. The cart and checkout layouts stack vertically on smaller screens.

### Error Handling

If the API request fails, the app shows an error message with a "Try Again" button instead of crashing or showing a blank page. I created a reusable ErrorMessage component for this.

### Loading State

While the API data is being fetched, a spinner shows up with a message like "Loading fresh pizzas..." instead of an empty screen. This is handled by a reusable Loader component.

---

## Folder Structure

```
src/
├── assets/         → Images and icons
├── components/     → Reusable UI pieces
├── pages/          → Full-screen page views
├── context/        → Global state (cart)
├── services/       → API calls
├── hooks/          → Custom React hooks
├── routes/         → Route definitions
├── utils/          → Helper functions
├── data/           → Static data (categories)
```

**assets/** — Stores images and icons used across the project.

**components/** — Contains all reusable components like Navbar, PizzaCard, Button, SearchBar, Footer, Loader, etc. Each component has its own folder with a `.jsx` file and a `.css` file together. This makes it easy to find everything related to one component.

**pages/** — These are the top-level views tied to routes — Home, Menu, PizzaDetails, Cart, Checkout, and NotFound. Each page is basically a composition of smaller components.

**context/** — Holds the CartContext file. This is where the global cart state lives. Any component in the app can read or update the cart through this context.

**services/** — Contains `api.js`, which has all the fetch calls. Components never call `fetch()` directly. They always go through the service layer. This keeps things organized and makes it easy to change the API URL or error handling in one place.

**hooks/** — Custom hooks go here. Right now there's `usePizzas`, which handles fetching the pizza menu and returning the data, loading state, and error state. This keeps the data-fetching logic out of the page components.

**routes/** — Has `AppRouter.jsx` which defines all the routes in one place. Keeps routing separate from the layout.

**utils/** — Small helper functions. For example, `formatPrice.js` formats a number like `12` into `"$12.00"`.

**data/** — Static data that doesn't come from the API. Right now it has `categories.js` which maps each pizza to a category since the API doesn't include one.

---

## React Concepts Used

**Functional Components** — Every component is a function. No class components anywhere in the project.

**Props** — Data flows from parent to child through props. For example, the Menu page passes each pizza's data to the PizzaCard component as a prop.

**useState** — Used for managing local state like the search input value, selected category, form fields, and the cart items array.

**useEffect** — Used to fetch data when a component first loads. The usePizzas hook runs a useEffect to call the API on mount.

**Context API** — The cart state is shared globally using React's Context API. I created a CartProvider that wraps the entire app, and a useCart hook that any component can call to read or update the cart.

**React Router** — Handles navigation between pages. I used `NavLink` for active link styling in the navbar, `useParams` to read the pizza ID from the URL on the details page, and `useNavigate` for programmatic navigation after placing an order.

**Conditional Rendering** — The app shows different things depending on the state. Loading spinner while fetching, error message if something fails, "Sold Out" badge on unavailable pizzas, empty cart message when there are no items.

**List Rendering** — Pizza lists, cart items, ingredients, and categories are all rendered using `.map()` with proper `key` props.

**Event Handling** — Click handlers for adding to cart, removing items, changing quantities, submitting forms, toggling the mobile menu, and filtering categories.

**Reusable Components** — Button, Loader, and ErrorMessage are used across multiple pages. The Button component accepts props for different variants (primary, outline, danger) and sizes (sm, md, lg).

---

## API Integration

The project fetches pizza data from the **React Fast Pizza API**:

- `GET /api/menu` — Returns all pizzas with name, price, image, ingredients, and availability
- `POST /api/order` — Accepts order data and creates a new order

All API calls are inside `src/services/api.js`. This file exports two functions: `fetchMenu()` and `createOrder()`. Components import these functions instead of writing fetch calls themselves.

The data loading works like this: the `usePizzas` custom hook calls `fetchMenu()` inside a `useEffect`. While the data is loading, `isLoading` is true. If something goes wrong, `error` gets set. The page component checks these values and shows the Loader, ErrorMessage, or the pizza grid accordingly.

The API is hosted on Render's free tier, so the first request can take around 30 seconds if the server was sleeping. After that, responses are fast.

---

## Application Flow

Here's how a user moves through the app:

1. **Opens the app** → Lands on the Home page. Sees the hero section and 6 featured pizzas.

2. **Clicks "View Full Menu" or the Menu link** → Goes to the Menu page. All pizzas load from the API.

3. **Searches or filters** → Types in the search bar to find a pizza by name, or clicks a category pill to narrow down the list.

4. **Clicks a pizza card** → Goes to the Pizza Details page. Sees the full image, ingredients, price, and a quantity selector.

5. **Adds to cart** → Clicks "Add to Cart". The navbar cart badge updates with the item count.

6. **Opens the cart** → Sees all added items with quantities and prices. Can increase, decrease, or remove items.

7. **Proceeds to checkout** → Fills in name, phone, and address. Sees the order summary on the side.

8. **Places the order** → Clicks the Place Order button. The order is sent to the real API. Cart gets cleared and the user is redirected to the home page.

---

## Challenges

**Organizing the folder structure** — Deciding where to put things was harder than expected. I ended up keeping each component in its own folder with its CSS file right next to it. This made it much easier to find and edit things.

**Managing cart state globally** — The cart needs to be accessible from the Navbar (badge count), Cart page, Checkout page, and PizzaCard (add button). Context API was the right choice here — it saved me from passing cart props through multiple levels.

**Handling async API calls** — Dealing with loading states, errors, and the data itself requires careful state management. I created the usePizzas custom hook to keep this logic in one place instead of repeating it on every page.

**Keeping components small and reusable** — It's tempting to put everything in one big component. I had to think about what can be reused and split things into smaller pieces. The Button and Loader components are used in many places.

**Responsive design** — Making the layout work on all screen sizes meant testing different breakpoints. The pizza grid, navbar, cart layout, and checkout form all needed separate responsive adjustments.

---

## What I Learned

This project taught me how to think in components. Instead of building one big page, I learned to break the UI into small, independent pieces that each handle one thing.

I got comfortable with React hooks — especially useState for local state and useEffect for side effects like API calls. Writing a custom hook (usePizzas) showed me how to extract and reuse logic across components.

Context API made a lot more sense after I actually used it for the cart. Reading about it in the docs felt abstract, but implementing addToCart, removeFromCart, and seeing the badge update in the Navbar made it click.

Working with a real API instead of fake data forced me to handle loading and error states properly. It also made the app feel more realistic.

Probably the biggest takeaway was project structure. Having a clear folder organization with separated concerns (services for API, hooks for logic, components for UI, pages for views) makes the codebase much easier to navigate and maintain.

---

## Future Improvements

- **User Login** — Add authentication so users can have their own accounts
- **Order History** — Let users see their past orders
- **Favorites** — Save favorite pizzas for quick access
- **Payment Gateway** — Integrate Stripe or PayPal for real payments
- **Admin Dashboard** — A separate panel to manage the menu and orders
- **Better Animations** — Add page transitions and micro-interactions with Framer Motion
- **Dark Mode** — Toggle between light and dark themes
- **Cart Persistence** — Save cart data in localStorage so it survives page refreshes
- **Unit Tests** — Add tests with Vitest to make sure everything works correctly

---

## Final Notes

This project is focused on writing clean, readable React code with a proper architecture. It's not trying to be the most feature-packed app — it's about doing the basics well.

Every component has a single responsibility. The code is organized so anyone can open the project and understand where things are. Variable names are descriptive, comments are minimal and useful, and the folder structure follows real-world patterns.

I built this as a portfolio project and a learning exercise. It covers the core React concepts that matter for interviews and real jobs — components, hooks, routing, global state, API integration, and responsive design.
