# cart

A basic shopping cart built with React and Vite. The cart is saved in the
browser's `localStorage`, so it survives a refresh.

## Running it

```
npm install
npm start
```

This opens the app at http://localhost:3000.

| Command | What it does |
|---|---|
| `npm start` | Start the development server |
| `npm test` | Run the tests and re-run them on changes |
| `npm run build` | Build for production into `build/` |
| `npm run preview` | Serve the production build locally |

Products and the starting cart are defined in `src/products.js`.

To get the starting cart back, run `localStorage.removeItem('cart')` in the
browser console and refresh.
