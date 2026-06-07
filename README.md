# Financial Dashboard

A modern, responsive financial dashboard built with **React**, **Vite**, and **Tailwind CSS v4**. It simulates a personal finance app with interactive charts, account overviews, transaction history, credit card management, and more — all powered by structured mock data.

![Stack](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Stack](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Stack](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![Stack](https://img.shields.io/badge/Recharts-3-22B5BF)

## Features

- **Overview KPIs** — total balance, monthly income, expenses, and savings rate with trend indicators
- **Interactive charts (Recharts)** — revenue/expense area chart, category breakdown donut, weekly spending bar chart, and investment growth line chart
- **Transactions table** — searchable and filterable by category, with status badges
- **Credit cards widget** — carousel of cards with credit utilization bar
- **Quick transfer** — contact picker and amount input
- **Notifications panel** — dropdown with transfer and account alerts, filterable, with read/unread state
- **Quick actions menu** — shortcuts for Add Money, Invest, Transfer, Crypto, Bank Details, and Statement
- **Top Up modal** — add balance flow with quick amounts and payment method selection
- **Native dark mode** — toggle with persisted preference (`localStorage` + `prefers-color-scheme`)
- **Fully responsive layout** — sidebar navigation collapses on smaller screens

## Tech Stack

| Tool | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI library |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling with native dark mode support |
| [Recharts](https://recharts.org/) | Composable charting library |
| [Lucide React](https://lucide.dev/) | Icon set |

## Project Structure

```
src/
├── data/              # Mock data simulating an API (analytics, transactions, cards, notifications)
├── context/           # ThemeContext for dark mode state
├── components/
│   ├── layout/        # Sidebar, Header, NotificationsPanel, QuickActionsMenu
│   ├── dashboard/     # StatCard, StatsGrid, TransactionsTable, CreditCardWidget, QuickTransfer
│   ├── charts/        # RevenueChart, CategoryPieChart, WeeklyBarChart, InvestmentChart
│   └── modals/        # Modal (generic), TopUpModal
├── App.jsx            # Page layout composition
├── main.jsx           # App entry point
└── index.css          # Tailwind import & global styles
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

## Mock Data

All financial data is mocked in `src/data/` to simulate a real API response, making it easy to swap in a real backend later. Currency values are formatted in **EUR** using `Intl.NumberFormat`.

## License

This project is for educational purposes.
