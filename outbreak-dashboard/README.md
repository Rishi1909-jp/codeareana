# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
```
# Outbreak Dashboard — Starter


## Setup
1. Ensure node 18+ installed.
2. npm install
3. npm run dev


## Notes
- This starter uses Vite + React. Add Recharts charts by replacing ChartsPlaceholder with Recharts components.
- Add react-leaflet/leaflet map in MapPlaceholder; remember to import Leaflet CSS when adding a real map:
import 'leaflet/dist/leaflet.css'


## Optional: shadcn/ui
- To use shadcn/ui components (recommended for polished UI), follow their install docs. They pair well with Tailwind.


## Deploy
- Deploy on Vercel or Netlify. Link your GitHub repo and set build command `npm run build`.
```