# 🛒 Ecommerce — Stripe

> A full-stack e-commerce platform with customer and admin interfaces, Stripe payments, and Cloudinary image uploads.

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com/)
[![Stripe](https://img.shields.io/badge/Stripe-626CD9?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

---

## 🔗 Live Deployments

| Service | URL |
|--------|-----|
| 🛍️ Customer Frontend | [ecommerce-stripe-crjo.vercel.app](https://ecommerce-stripe-crjo.vercel.app/) |
| 🛠️ Admin Dashboard | [ecommerce-stripe-v4x8.vercel.app](https://ecommerce-stripe-v4x8.vercel.app/) |
| ⚙️ Backend API | [ecommerce-stripe-sigma.vercel.app](https://ecommerce-stripe-sigma.vercel.app/) |

---

## ✨ Features

- 🔐 **User Auth** — Register, login, and JWT-based authentication
- 🧑‍💼 **Admin Auth** — Dedicated admin login to manage products and orders
- 📦 **Products** — Add (with image uploads), list, view, and remove products
- 🛒 **Cart & Orders** — Add to cart, place orders via COD or Stripe
- 💳 **Payments** — Stripe Checkout integration with payment verification
- 🖼️ **Image Uploads** — Cloudinary integration for product images

---

## 🧰 Tech Stack

### 🎨 Frontend (Customer)
- [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Axios](https://axios-http.com/)

### 🛠️ Admin UI
- [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Axios](https://axios-http.com/)

### ⚙️ Backend
- [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/)
- [MongoDB](https://mongodb.com/) via [Mongoose](https://mongoosejs.com/)
- [Stripe](https://stripe.com/) — Payments
- [Cloudinary](https://cloudinary.com/) — Image storage
- [JWT](https://jwt.io/) — Authentication

---

## 📁 Repository Structure

```
├── frontend/       # 🛍️ Customer-facing React app (Vite)
├── admin/          # 🛠️ Admin dashboard (Vite + React)
└── backend/        # ⚙️ Express API, routes, controllers, models, config
```

---

## 🔧 Prerequisites

Before you begin, ensure you have the following:

- [Node.js](https://nodejs.org/) v18+
- A [MongoDB](https://mongodb.com/) instance (URI)
- A [Cloudinary](https://cloudinary.com/) account (API keys)
- A [Stripe](https://stripe.com/) account (Secret Key)

---

## 🌐 Environment Variables

Create a `.env` file inside the `backend/` directory with the following variables:

```env
# 🗄️ Database
MONGODB_URI=your_mongodb_connection_uri

# 🖥️ Server
PORT=4000

# 🖼️ Cloudinary
CLOUDINARY_NAME=your_cloud_name
CLOUDINART_API_KEY=your_api_key
CLOUDINART_SECRET_KEY=your_api_secret

# 🔐 Auth
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password

# 💳 Stripe
STRIPE_SECRET_KEY=your_stripe_secret_key

# 🔗 Frontend
FRONTEND_URL=https://your-frontend-url.vercel.app
```

> ⚠️ Note: The Cloudinary variable names in the codebase use `CLOUDINART_*` (not `CLOUDINARY_*`). Keep them consistent with the code or rename both.

---

## 🚀 Getting Started

### ⚙️ Backend

```bash
cd backend
npm install

# Development (with auto-reload)
npm run server

# Production
npm start
```

> Entry point: `backend/server.js`
> Config files: `backend/config/mongodb.js`, `backend/config/cloudinary.js`

---

### 🛍️ Frontend (Customer)

```bash
cd frontend
npm install
npm run dev
```

**Build for production:**
```bash
npm run build
```

---

### 🛠️ Admin Dashboard

```bash
cd admin
npm install
npm run dev
```

**Build for production:**
```bash
npm run build
```

---

## 📡 API Reference

Base path: `/api`

### 👤 User Routes — `/api/user`

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| `POST` | `/register` | Register a new user | `{ name, email, password }` |
| `POST` | `/login` | Login and receive JWT token | `{ email, password }` |
| `POST` | `/admin` | Admin login | `{ email, password }` |

---

### 📦 Product Routes — `/api/product`

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/add` | Add a product with images | 🔒 Admin |
| `GET` | `/list` | List all products | Public |
| `POST` | `/remove` | Remove a product by ID | 🔒 Admin |
| `POST` | `/single` | Get single product details | Public |

> `/add` accepts `multipart/form-data` with fields: `image1`–`image5`, `name`, `description`, `price`, `category`, `subCategory`, `sizes` (JSON string), `bestseller`.

---

### 🧾 Order Routes — `/api/order`

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/place` | Place a COD order | 🔒 User |
| `POST` | `/stripe` | Create Stripe checkout session | 🔒 User |
| `POST` | `/verifyStripe` | Verify Stripe payment | 🔒 User |
| `POST` | `/list` | List all orders | 🔒 Admin |
| `POST` | `/status` | Update order status | 🔒 Admin |

---

## 📝 Notes & Recommendations

- 🔤 **Typo in env vars** — `CLOUDINART_API_KEY` and `CLOUDINART_SECRET_KEY` have a typo. Consider renaming to `CLOUDINARY_API_KEY` / `CLOUDINARY_SECRET_KEY` for clarity (update both `.env` and source code).
- 🔒 **Security** — Always store secrets in environment variables; never commit `.env` to version control.
- 🗄️ **MongoDB** — Ensure your `MONGODB_URI` includes valid credentials or use a managed service like [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).

---

## 🚢 Deployment

This repo includes `vercel.json` in multiple folders, making it straightforward to deploy on [Vercel](https://vercel.com/).

For the backend, supported platforms include:
- [Render](https://render.com/)
- [Railway](https://railway.app/)
- [Heroku](https://heroku.com/)
- Vercel Serverless (with adjustments)

---

## 🤝 Contributing

Contributions are welcome! Please open an [issue](../../issues) or submit a [pull request](../../pulls).
Follow the JavaScript/React style conventions used throughout the repo.

---

## 📄 License

This project does not currently include a license file. Add a `LICENSE` file if you plan to open-source this project.

---

<p align="center">Made with ❤️ using React, Express, MongoDB & Stripe</p>
