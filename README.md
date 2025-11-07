# 💰 ExpenseIQ Frontend

Modern, beautiful personal finance manager built with React, TypeScript, and TailwindCSS v4.

---

## ✨ Features

- 🎨 **Modern UI** - Built with shadcn/ui and TailwindCSS v4
- ⚡ **Fast** - Powered by Vite
- 🔒 **Secure** - JWT authentication
- 📊 **Visual** - Beautiful charts with Recharts
- 🎭 **Animated** - Smooth animations with Framer Motion
- 📱 **Responsive** - Works on all devices


---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework |
| **TypeScript** | Type safety |
| **Vite** | Build tool |
| **TailwindCSS v4** | Styling |
| **shadcn/ui** | UI components |
| **React Query** | Data fetching |
| **Axios** | HTTP client |
| **Zustand** | State management |
| **React Router** | Routing |
| **Zod** | Validation |
| **React Hook Form** | Forms |
| **Recharts** | Charts |
| **Framer Motion** | Animations |
| **Lucide Icons** | Icons |
| **date-fns** | Date utilities |

---

## 🚀 Quick Start

### **Prerequisites:**
- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Backend running on http://localhost:8081

### **Installation:**

```bash
# Navigate to project
cd expense-iq-frontend

# Install dependencies
pnpm install

# Install shadcn/ui components
pnpx shadcn-ui@latest init

# Run development server
pnpm dev
```

Open http://localhost:3000

---

## 📁 Project Structure

```
src/
├── api/                    # API layer (Axios + endpoints)
├── assets/                 # Static assets (icons, images)
├── components/             # React components
│   ├── ui/                 # shadcn/ui components
│   ├── layout/             # Layout components
│   ├── auth/               # Auth components
│   ├── dashboard/          # Dashboard components
│   ├── transactions/       # Transaction components
│   ├── budget/             # Budget components
│   ├── accounts/           # Account components
│   ├── goals/              # Goal components
│   └── shared/             # Shared components
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities & configs
├── pages/                  # Page components
├── routes/                 # Route configuration
├── store/                  # Zustand stores
├── types/                  # TypeScript types
├── constants/              # Constants & enums
├── utils/                  # Helper functions
├── schemas/                # Zod validation schemas
├── styles/                 # Global styles
├── App.tsx                 # Main app component
└── main.tsx                # Entry point
```

---

## 🎯 Available Scripts

```bash
# Development
pnpm dev              # Start dev server (http://localhost:3000)

# Build
pnpm build            # Build for production
pnpm preview          # Preview production build

# Code Quality
pnpm lint             # Run ESLint
pnpm format           # Format with Prettier

# shadcn/ui
pnpx shadcn-ui@latest add [component]  # Add component
```

---

## 🔌 Backend Integration

Connects to ExpenseIQ backend:

- **API Base URL:** http://localhost:8081/api
- **Proxy:** Configured in vite.config.ts
- **Auth:** JWT tokens in localStorage
- **CORS:** Handled by backend

---

## 🔐 Authentication Flow

```
1. User visits app
2. Redirected to /login
3. Enter credentials
4. Backend validates & returns JWT
5. Token stored in localStorage
6. User redirected to /dashboard
7. Token sent with all API requests
8. Auto-logout on token expiry
```

---

## 📊 Features to Implement

### **Authentication:**
- [x] Login page
- [x] Register page
- [ ] Forgot password
- [ ] Profile settings

### **Dashboard:**
- [ ] Quick stats
- [ ] Spending trends
- [ ] Category breakdown
- [ ] Recent transactions
- [ ] Budget overview

### **Transactions:**
- [ ] List transactions
- [ ] Add transaction
- [ ] Edit transaction
- [ ] Delete transaction
- [ ] Filter & search
- [ ] Export data

### **Budgets:**
- [ ] Set budgets
- [ ] Track progress
- [ ] Budget alerts
- [ ] Monthly comparison

### **Goals:**
- [ ] Create goals
- [ ] Track progress
- [ ] Contribute to goals
- [ ] Goal completion

### **Reports:**
- [ ] Income vs Expense
- [ ] Category breakdown
- [ ] Monthly trends
- [ ] Export reports

---

## 🤝 Contributing

This is a personal project, but contributions are welcome!

---




