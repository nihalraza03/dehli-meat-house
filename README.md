# Dehli Meat House

Food ordering web app for a nihari, paya and qorma restaurant.
Web Engineering, Assignment 1 (User Portal), Group 9.

React + Tailwind, Context API, Node.js + Express, MySQL.

## Live demo (Assignment 1)

| Part | Link |
| --- | --- |
| Site | https://dehli-meat-house.vercel.app |
| API | https://dehli-meat-house-api.vercel.app/api/menu |

Both links are deployed from the [`assignment-1`](https://github.com/nihalraza03/dehli-meat-house/tree/assignment-1) branch, which holds the Assignment 1 version. Later work goes on `main`.

## Run it on a laptop

1. Start **MySQL** in XAMPP. In phpMyAdmin, import `database/foodhub.sql` (once).
2. Backend:

```bash
cd server
npm install
node server.js
```

3. Frontend, in a second terminal in the project folder:

```bash
npm install
npm run dev
```

Open http://localhost:5173

## API

| Method | URL | What it does |
| --- | --- | --- |
| GET | `/api/menu` | all dishes |
| GET | `/api/menu/:id` | one dish, 404 if the id is unknown |
| POST | `/api/orders` | saves an order, returns `orderId` |

## Environment variables (only needed online)

- Backend: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_SSL=true`
- Frontend: `VITE_API_URL`, the backend address without a slash at the end

## Who did what

| Member | Part |
| --- | --- |
| Syed Muhammad Nihal (66044) | Database, Express API, project setup |
| Sajeel Siddique (66095) | Context cart, My Order panel, Place Order, navbar badge |
| Zaid Maju (66057) | Brand and theme, hero, menu page, dish cards, loading and error states |
