# 🚖 Driver Dashboard

A full-stack **Driver & Route Management Dashboard** built with **Next.js, TypeScript, and ShadCN UI**.
This project was developed as part of an internship task and demonstrates **CRUD operations, authentication, responsive UI, and reporting features**.

---

## 🌍 Live Demo

👉 [Driver Dashboard on Vercel](https://driver-dashboard-kappa.vercel.app/) 

---

## ✨ Features

* 🔑 **Authentication**

  * Sign up, login, logout
  * Google OAuth with NextAuth.js

* 👨‍✈️ **Driver Management**

  * Add, edit, delete, and view drivers
  * Responsive data table with pagination

* 🛣️ **Route Management**

  * Add, edit, delete, and view routes
  * Separate pages for CRUD actions

* 📊 **Reports & Charts**

  * Line chart, circle chart, and summary cards
  * Quick insights into drivers & routes

* 🖥️ **Dashboard Layout**

  * Sidebar, navbar, dark mode toggle
  * Fully responsive across devices
  * search & sorting for Drivers and Routes


* ⚡ **Modern Tech**

  * Next.js App Router
  * TypeScript
  * ShadCN UI components
  * Tailwind CSS
  * Zod validation

---

## 📂 Project Structure

```
driver-dashboard/
├── src/
│   ├── app/                    # Next.js app router pages
│   │   ├── api/               # API routes
│   │   ├── dashboard/         # Dashboard pages
│   │   │   ├── driver/        # Driver management pages
│   │   │   ├── route/         # Route management pages
│   │   │   └── reports/       # Reports page
│   │   ├── actions/           # Server actions
│   │   └── signup/            # Authentication pages
│   ├── components/            # Reusable components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── charts/           # Chart components
│   │   ├── _driver/          # Driver-specific components
│   │   ├── _route/           # Route-specific components
│   │   ├── _cards/           # Card components
│   │   └── _buttons/         # Button components
│   ├── lib/                  # Utility functions
│   ├── types/                # TypeScript interfaces
│   └── hooks/                # Custom React hooks
└── public/                   # Static assets
```

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/Mooddex/driver-dashboard.git
cd driver-dashboard
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory:

```env
NEXTAUTH_SECRET=your_secret_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
URL_PLACEHOLDER=https://api.mockae.com/fakeapi/users

```

### 4. Run the development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) 🚀

---

## ☁️ Deployment (Vercel)

1. Push your project to **GitHub**.
2. Go to [Vercel](https://vercel.com/) and import the repo.
3. Add your environment variables in Vercel’s dashboard under **Project → Settings → Environment Variables**:

   * `NEXTAUTH_SECRET`
   * `GOOGLE_CLIENT_ID`
   * `GOOGLE_CLIENT_SECRET`
4. Deploy! 🎉

Your app will be live at:

```
https://your-vercel-link.vercel.app
```

---

## 🛠️ Tech Stack

* **Framework:** [Next.js](https://nextjs.org/) (App Router, TypeScript)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/), [ShadCN UI](https://ui.shadcn.com/)
* **Auth:** [NextAuth.js](https://next-auth.js.org/) (Google OAuth + Credentials)
* **Validation:** [Zod](https://zod.dev/)
* **Charts:** Recharts

---

## 📌 Future Improvements

* Connect to a real backend (MongoDB / REST API) for persistent data
* Expand reporting with more KPIs

---

## 📄 License

This project is licensed under the MIT License.

---