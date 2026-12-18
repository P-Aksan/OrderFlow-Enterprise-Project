# OrderFlow Enterprise

A responsive commerce and order-operations demo recreated from the supplied OrderFlow screenshots. It includes a storefront, product details, guest checkout, browser-persisted order lookup, customer account demo, admin analytics, order status management, inventory view and CSV export.

## Technology
- React 18 + Vite
- Responsive CSS
- Browser `localStorage` for demo order persistence
- GitHub Actions + GitHub Pages deployment
- Optional Apache Airflow daily-summary DAG example (`airflow/dags/`)

## Run locally (no Docker)
Requirements: Node.js 20 or newer.

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite.

To make a production build:

```bash
npm run build
```

## Deploy on GitHub Pages
1. Create a new GitHub repository, for example `OrderFlow-Enterprise`.
2. Upload the contents of this project (the `.github` folder must be included) to the repository's `main` branch.
3. Open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Open the **Actions** tab and wait for **Deploy OrderFlow frontend to GitHub Pages** to finish successfully.
6. Your URL will be `https://YOUR-GITHUB-USERNAME.github.io/REPOSITORY-NAME/`.

The Vite base path is currently configured for a repository named `OrderFlow-Enterprise`. If you use a different repository name, edit `frontend/vite.config.js` and change `/OrderFlow-Enterprise/` to `/<YOUR-REPOSITORY-NAME>/`, then commit the change.

## Demo credentials and behaviour
- Customer account: use the **My Account → Create Account** form with any email and password.
- Admin console: this is a UI demonstration. The form accepts any non-empty email and password.
- Orders are stored in the current browser's `localStorage`. They remain in that browser after refresh, but are not shared with other devices or visitors.
- A seeded sample order can be looked up with:
  - Order ID: `OF-096E3D89EA72`
  - Email: `aksan@example.com`

## Important deployment limitation
GitHub Pages serves static frontend files only. It cannot run FastAPI, a database server, Kafka brokers or Airflow. This package is deliberately configured to work as a frontend-only demonstration without Docker or backend credentials. For a real multi-user commerce system with shared orders, secure authentication, persistent database storage, email notifications and live event streaming, deploy a separate API/database and configure the frontend to call it. Do not use the demo admin login or browser storage for real customer information or production transactions.

## Airflow example
`airflow/dags/orderflow_daily_summary.py` is an optional example DAG for a daily batch analytics task. It is included as source code for learning and presentation. It will execute only after installing and configuring Apache Airflow separately. It is not required by the frontend.

## Repository structure
```text
.
├── .github/workflows/deploy.yml
├── airflow/dags/orderflow_daily_summary.py
├── frontend/
│   ├── public/images/
│   ├── src/App.jsx
│   ├── src/main.jsx
│   ├── src/style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```
