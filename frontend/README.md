# FinancePro frontend

FinancePro is a responsive financial-planning and education demo built with React 19, TypeScript, Vite, Tailwind CSS, React Router, Lucide, and Recharts. All financial and portfolio values are illustrative; no live market feed or financial account is connected.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run build` for a production TypeScript check and Vite build, and `npm run lint` for ESLint.

## Frontend features

- Responsive dashboard, collapsible navigation, page search, and light/dark themes.
- Ten interactive financial calculators with reusable formulas in `src/utils/finance/calculations.ts`.
- Personal finance demo transactions with Zod validation and browser-local persistence.
- Illustrative investment portfolio and filterable financial learning lessons.
- Assistant chat UI with labelled demo replies when the configured assistant endpoint is unavailable.
- Settings for profile, theme, display currency, notifications, and privacy mode.

## API integration

The Axios client in `src/services/apiClient.ts` reads `VITE_API_BASE_URL` and defaults to `/api`. Set this variable in a local `.env` file when connecting a backend, for example:

```dotenv
VITE_API_BASE_URL=http://localhost:3000/api
```

The frontend never stores or sends an API key. Service modules in `src/services/` define the intended authentication, dashboard, transaction, calculator, investment, and assistant API boundaries. Demo interactions remain client-side until those endpoints are implemented.
