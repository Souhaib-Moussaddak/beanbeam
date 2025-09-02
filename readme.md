# BeanBeam ☕ — Clone & Run Guide

> Quick, reliable steps to **clone**, **(re)install**, **configure MongoDB**, **seed**, and **run** the project locally. No prior backend/frontend experience required.

---

## TL;DR — One‑shot commands

> Paste these **step by step** in your terminal. Choose **Atlas** or **Local MongoDB** when you reach the MongoDB section.

```bash
# 1) Clone the repo
git clone https://github.com/Rabie-Lafkir/beanbeam.git
cd beanbeam

# 2) Install SERVER deps and prepare env
cd server
npm install
# copy env file (choose one command that works in your shell)
# Bash/Git Bash/Mac/Linux:
cp .env.example .env
# PowerShell:
# Copy-Item .env.example .env
# Windows CMD:
# copy .env.example .env
cd ..

# 3) Install CLIENT deps
cd client
npm install
cd ..

# 4) Start BOTH apps in two terminals
# Terminal A
cd server && npm run dev
# Terminal B
cd client && npm start

# 5) Seed sample data (run once while server is running)
curl -X POST http://localhost:3000/_seed
# or open http://localhost:3000/_seed in your browser
```

---

## Requirements

* **Node.js 22** (or 20+). Check with `node -v`.
* **npm** (comes with Node).
* **MongoDB** — choose **one**:

  * **Local MongoDB** (runs on your machine), or
  * **MongoDB Atlas** (free cloud database).

---

## 1) Clone the repository

```bash
git clone https://github.com/Rabie-Lafkir/beanbeam.git
cd beanbeam
```

If you don’t have Git, download ZIP from the repo page → extract → open a terminal in the folder.

---

## 2) Install dependencies

### Server

```bash
cd server
npm install
# Prepare env file
# (run ONE of the following depending on your shell)
cp .env.example .env              # Bash/Git Bash/macOS/Linux
# Copy-Item .env.example .env    # PowerShell
# copy .env.example .env         # Windows CMD
cd ..
```

### Client

```bash
cd client
npm install
cd ..
```

> If you see errors during install, try: `npm cache clean --force` then run `npm install` again.

---

## 3) Configure MongoDB (choose ONE)

### Option A — Local MongoDB

1. Install **MongoDB Community Server** (default settings). On macOS via Homebrew:

   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   brew services start mongodb-community
   ```
2. Set this in `server/.env`:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/beanbeam
   PORT=3000
   CORS_ORIGIN=http://localhost:4200
   ```

### Option B — MongoDB Atlas (cloud, free)

1. Create a free cluster at [https://www.mongodb.com/atlas/database](https://www.mongodb.com/atlas/database).
2. Create a **Database User** (username & password).
3. **Network Access** → allow your IP (or `0.0.0.0/0` for dev).
4. Copy the **Driver connection string** and put it in `server/.env`:

   ```env
   MONGODB_URI=mongodb+srv://<USERNAME>:<PASSWORD>@<CLUSTER>.mongodb.net/beanbeam?retryWrites=true&w=majority&appName=<APPNAME>
   PORT=3000
   CORS_ORIGIN=http://localhost:4200
   ```

   Replace placeholders with your Atlas values.

> Save the file and **restart** the server if it’s already running.

---

## 4) Run locally (two terminals)

### Terminal A — API Server

```bash
cd beanbeam/server
npm run dev
```

Expected logs: **Connected to MongoDB** and **Server listening on 3000**.

### Terminal B — Web Client

```bash
cd beanbeam/client
npm start
```

Opens **[http://localhost:4200](http://localhost:4200)** automatically.

---

## 5) Seed sample data (run once)

With the **server running**:

* Browser: open `http://localhost:3000/_seed`
* or cURL:

  ```bash
  curl -X POST http://localhost:3000/_seed
  ```

This creates:

* 3 categories (Coffee, Tea, Pastries)
* \~12 products with realistic sizes/options/prices

> You can re-run seeding to refresh demo data (it resets then inserts).

---

## 6) Verify quickly

* Categories:

  ```bash
  curl http://localhost:3000/api/categories
  ```
* Open app: **[http://localhost:4200](http://localhost:4200)**
* Try **Menu → Add to Cart → Cart → Place Order**
* Leave a **Feedback** and send a **Contact** message

---

## 7) Clean re‑install / regenerate everything

If your environment is messy or installs failed, do a **clean reinstall**:

```bash
# from project root
# 1) Remove lockfiles & node_modules (both server and client)
rm -rf server/node_modules server/package-lock.json \
       client/node_modules client/package-lock.json
# Windows PowerShell equivalent:
# Remove-Item -Recurse -Force server/node_modules, server/package-lock.json, client/node_modules, client/package-lock.json

# 2) Reinstall deps using the lockfiles from repo (if any) or fresh
cd server && npm install && cd ..
cd client && npm install && cd ..

# 3) (Optional) clear npm cache if issues persist
npm cache clean --force

# 4) Re-run apps as in section 4 and re-seed (section 5)
```

**Reset database** (local Mongo only):

```bash
# WARNING: drops the DB
env MONGO_URL="mongodb://127.0.0.1:27017" mongo <<'JS'
use beanbeam
db.dropDatabase()
JS
```

Then re-run the **seed** step.

---

## 8) Troubleshooting

* **Cannot connect to MongoDB**

  * Local: ensure service is running; URI is `mongodb://127.0.0.1:27017/beanbeam`.
  * Atlas: check user/pass, IP allowlist, and the exact connection string.
* **CORS error** in browser

  * `CORS_ORIGIN=http://localhost:4200` in `server/.env`, then **restart** the server.
* **Port already in use**

  * Change `PORT` in `server/.env` (e.g. 3001). If you change it, update the client API base if needed.
* **Icons not visible**

  * Ensure PrimeIcons installed and imported in `client/src/styles.css`:

    ```css
    @import "tailwindcss";
    @plugin "tailwindcss-primeui";
    @custom-variant dark (&:where(.dark *));
    @import "primeicons/primeicons.css";
    ```
* **Dark mode toggle not working**

  * Client uses a `ThemeService` that toggles `<html class="dark">` and PrimeNG is configured with `darkModeSelector: '.dark'`.
  * Hard-refresh if styles are cached.

---

## 9) Scripts

**Server**

* `npm run dev` — start API with auto-reload
* `npm start` — start API normally

**Client**

* `npm start` — dev server at `http://localhost:4200`
* `npm run build` — production build

---

## 10) Project structure (what’s where)

```
beanbeam/
├─ server/                    # Express API
│  ├─ src/
│  │  ├─ app.js               # express app
│  │  ├─ index.js             # server start
│  │  ├─ lib/db.js            # Mongo connection
│  │  ├─ models/              # Mongoose schemas
│  │  ├─ validators/          # Zod schemas
│  │  ├─ controllers/         # route handlers
│  │  ├─ routes/              # /api endpoints
│  │  └─ seed/seed.js         # dev-only seed
│  ├─ .env.example
│  └─ package.json
└─ client/                    # Angular 19 app
   ├─ src/app/
   │  ├─ shared/              # header, footer, services, UI
   │  └─ features/            # home, menu, cart, feedback, contact
   ├─ src/styles.css          # Tailwind v4 + PrimeNG + PrimeIcons import
   └─ package.json
```

---

## 11) Done!

* Server: **[http://localhost:3000](http://localhost:3000)**
* Client: **[http://localhost:4200](http://localhost:4200)**
* Seed endpoint (once): **[http://localhost:3000/\_seed](http://localhost:3000/_seed)**

