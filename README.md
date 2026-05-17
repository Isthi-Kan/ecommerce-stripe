**Ecommerce - Stripe**

- **Description**: Full-stack e-commerce project with React frontends (customer and admin), an Express/MongoDB backend, Cloudinary image uploads, and Stripe payments.
- Frontend Deployement link: [https://ecommerce-stripe-crjo.vercel.app/]
- Admin Dashboard Deployement link: [https://ecommerce-stripe-v4x8.vercel.app/]
- Backend Deployement link: [https://ecommerce-stripe-sigma.vercel.app/]

**Features**
- **User auth**: Register, login, JWT-based auth.
- **Admin auth**: Admin login to manage products and orders.
- **Products**: Add (with image uploads), list, view, and remove products.
- **Cart & Orders**: Add to cart, place orders (COD and Stripe), order management.
- **Payments**: Stripe Checkout integration with verification.

**Tech Stack**
- **Frontend (Customer)**: React, Vite, Tailwind CSS, Axios.
- **Admin UI**: React, Vite, Tailwind CSS, Axios.
- **Backend**: Node.js, Express, MongoDB (Mongoose), Stripe, Cloudinary.

**Repository Structure**
- **admin/**: Admin dashboard source (Vite + React).
- **frontend/**: Customer-facing React app (Vite).
- **backend/**: Express API, routes, controllers, models, and config.

**Prerequisites**
- Node.js (v18+ recommended)
- MongoDB instance (URI)
- Cloudinary account (API keys)
- Stripe account (Secret Key)

**Environment Variables**
Create a `.env` file for the backend with at least these variables:

- **MONGODB_URI**: MongoDB connection URI (base, database name appended in code as `/ecommerce`).
- **PORT**: (optional) Backend port (defaults to `4000`).
- **CLOUDINARY_NAME**: Cloudinary cloud name.
- **CLOUDINART_API_KEY**: Cloudinary API key (note code uses this exact variable name).
- **CLOUDINART_SECRET_KEY**: Cloudinary API secret (note code uses this exact variable name).
- **JWT_SECRET**: Secret for signing JWT tokens.
- **ADMIN_EMAIL** and **ADMIN_PASSWORD**: Admin credentials used by the admin login endpoint.
- **STRIPE_SECRET_KEY**: Stripe secret key used for creating checkout sessions.
- **FRONTEND_URL**: (optional) Frontend origin used in Stripe success/cancel URLs.

**Backend - Setup & Run**

Install dependencies and start the server (from `backend/`):

```bash
cd backend
npm install
# development with auto-reload
npm run server
# or production start
npm start
```

Notes:
- Server entry: [backend/server.js](backend/server.js)
- MongoDB connection: [backend/config/mongodb.js](backend/config/mongodb.js)
- Cloudinary config: [backend/config/cloudinary.js](backend/config/cloudinary.js)

**Frontend (Customer) - Setup & Run**

```bash
cd frontend
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

**Admin UI - Setup & Run**

```bash
cd admin
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

**API - Key Endpoints**
Base API path: `/api`

- **User** (`/api/user`) — [backend/routes/userRoute.js](backend/routes/userRoute.js)
  - `POST /register` — Register a new user. Body: `{ name, email, password }`.
  - `POST /login` — Login user. Body: `{ email, password }`. Returns `token`.
  - `POST /admin` — Admin login. Body: `{ email, password }`. Uses `ADMIN_EMAIL`/`ADMIN_PASSWORD`.

- **Product** (`/api/product`) — [backend/routes/productRoute.js](backend/routes/productRoute.js)
  - `POST /add` — Add product (admin protected). Form-data with images (`image1..image5`) and fields `name, description, price, category, subCategory, sizes (JSON string), bestseller`.
  - `GET /list` — Get all products.
  - `POST /remove` — Remove product (admin protected). Body: `{ id }`.
  - `POST /single` — Get single product details. Body: `{ productId }`.

- **Order** (`/api/order`) — [backend/routes/orderRoute.js](backend/routes/orderRoute.js)
  - `POST /place` — Place COD order (authenticated). Body: `{ userId, items, amount, address }`.
  - `POST /stripe` — Create Stripe checkout (authenticated). Body: `{ userId, items, amount, address }`.
  - `POST /verifyStripe` — Verify payment and update order. Body: `{ orderId, success, userId }`.
  - `POST /list` — (admin) List all orders.
  - `POST /status` — (admin) Update order status. Body: `{ orderId, status }`.

There are also cart routes imported in the server; see `backend/routes/` for full list.

**Notes & Recommendations**
- The Cloudinary env var names in code include a spelling `CLOUDINART_API_KEY` and `CLOUDINART_SECRET_KEY`. Consider renaming them to `CLOUDINARY_API_KEY`/`CLOUDINARY_SECRET` (and updating code) for clarity.
- Store secrets securely (use environment variables in deployment).
- Verify `MONGODB_URI` contains credentials or use a managed MongoDB service.

**Deploy**
- This repo includes `vercel.json` in several folders — the frontend and admin appear ready for Vercel deployments. The backend can be deployed to platforms supporting Node.js (Heroku, Render, Railway, or Vercel Serverless functions with adjustments).

**Contributing**
- Please open issues or PRs. Follow JS/React style used in the repo.

**License**
- Add a LICENSE file if you intend to open-source the code.

----
Generated by repository scan. If you want, I can:
- add example `.env.example` with variables,
- fix Cloudinary env var typos in code,
- or generate Postman collection for the API.
