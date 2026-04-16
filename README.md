# Redux Counter Page

[![React](https://img.shields.io/badge/React-19.2.0-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.10.1-purple?style=for-the-badge&logo=redux)](https://redux-toolkit.js.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.2-orange?style=for-the-badge&logo=vite)](https://vitejs.dev/)

A simple React application built with [Vite](https://vitejs.dev/) demonstrating **Redux Toolkit** for state management. Features a counter with increment, decrement, multiply, divide, and increment-by-amount actions.

## Features
- Redux store with `counterSlice` managing a numeric `value`.
- Actions: `increment(+1)`, `decrement(-1)`, `multiplication(x2)`, `divide(/2)`, `incrementByAmount(+payload)`.
- Reactive UI updates via `useSelector` and `useDispatch`.
- Includes a `Dummy` component receiving counter value as prop.

## Tech Stack
- **React** ^19.2.0 + React-Redux ^9.2.0
- **Redux Toolkit** ^2.10.1
- **Vite** ^7.2.2 (bundler)
- **ESLint** for code quality

## Quick Start

### Prerequisites
- Node.js (v18+ recommended)

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Opens at `http://localhost:5173` (or similar port).

### Build for Production
```bash
npm run build
```
Output in `dist/` folder.

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## Usage Example
The app displays the current counter value and provides buttons:
- `+` : Increment by 1
- `-` : Decrement by 1
- `*` : Multiply by 2
- `/` : Divide by 2
- Value updates in real-time!

**Demo interaction**:
```
Initial: 0
+ → 1
* → 2
/ → 1
```

## Project Structure
```
redux/
├── public/
├── src/
│   ├── App.jsx          # Main app with counter UI & Redux hooks
│   ├── App.css
│   ├── main.jsx         # Entry point (renders App to #root)
│   ├── index.css
│   ├── components/      # Dummy.jsx, subChild.jsx
│   ├── assets/          # react.svg
│   └── redux/           # Core state management
│       ├── store.js     # configureStore with counter reducer
│       └── counter/
│           └── counterSlice.js  # createSlice with reducers/actions
├── index.html           # Vite entry
├── package.json
├── vite.config.js
├── eslint.config.js
├── README.md  ← You are here!
└── TODO.md
```

## Key Files Breakdown
- **`src/redux/counter/counterSlice.js`**: Defines slice with initialState `{ value: 0 }` and reducers.
- **`src/redux/store.js`**: `configureStore({ reducer: { count: counterReducer } })`.
- **`src/App.jsx`**: Uses `useSelector(state => state.count.value)` and dispatches actions.

## Scripts Summary
| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## Development Notes
- Uses RTK best practices (createSlice auto-generates actions/reducer).
- No TypeScript (pure JS).
- Extend by adding more slices to store or components.

---

**Built with ❤️ using Vite + React + Redux Toolkit**

