# 🚀 ExpenseIQ Frontend - Installation Guide

## ✅ Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Backend running on http://localhost:8081

---

## 📦 Step 1: Install Dependencies

```powershell
cd C:\Users\ANDREW\CascadeProjects\expense-iq-frontend
pnpm install
```

This will install all dependencies including:
- React 18
- TypeScript
- Vite
- TailwindCSS v4
- React Query
- Axios
- Zustand
- Zod
- React Hook Form
- Framer Motion
- Lucide Icons
- date-fns
- And more...

---

## 🎨 Step 2: Install shadcn/ui Components (Optional)

shadcn/ui components are optional but recommended for better UI:

```powershell
# Initialize shadcn/ui
pnpx shadcn-ui@latest init

# When prompted, choose:
# - Style: Default
# - Base color: Slate
# - CSS variables: Yes

# Install individual components as needed:
pnpx shadcn-ui@latest add button
pnpx shadcn-ui@latest add card
pnpx shadcn-ui@latest add input
pnpx shadcn-ui@latest add label
pnpx shadcn-ui@latest add dialog
pnpx shadcn-ui@latest add select
pnpx shadcn-ui@latest add toast
```

Or install all at once:
```powershell
pnpx shadcn-ui@latest add button card input label dialog select toast avatar dropdown-menu separator tabs table switch badge alert skeleton
```

---

## 🔧 Step 3: Environment Setup

The `.env.local` file is already created with default values:

```env
VITE_API_BASE_URL=http://localhost:8081/api
VITE_APP_NAME=ExpenseIQ
VITE_APP_VERSION=1.0.0
VITE_NODE_ENV=development
VITE_ENABLE_DEVTOOLS=true
VITE_ENABLE_ANALYTICS=false
```

**No changes needed** unless your backend runs on a different port.

---

## 🏃 Step 4: Run Development Server

```powershell
pnpm dev
```

The app will start on: **http://localhost:3000**

---

## 🧪 Step 5: Test the Application

### **1. Start Backend First**
Make sure your Spring Boot backend is running:
```powershell
cd C:\Users\ANDREW\CascadeProjects\expense-iq-backend
mvn spring-boot:run
```

Backend should be running on: **http://localhost:8081**

### **2. Open Frontend**
Open browser: **http://localhost:3000**

### **3. Register a User**
- Click "Register here"
- Fill in the form:
  - Name: Test User
  - Email: test@example.com
  - Password: password123
  - Currency: USD
- Click "Create Account"

### **4. You Should See:**
- Redirect to dashboard
- Welcome message with your name
- Stats cards (will show 0 initially)
- Sidebar navigation

### **5. Test Navigation:**
- Click "Transactions" in sidebar
- Click "Dashboard" to go back
- Click user icon to see profile
- Click "Logout" to logout

---

## ⚠️ Troubleshooting

### **Issue: CSS @apply warnings**
**Solution:** These are expected with TailwindCSS v4 alpha. Ignore them - they don't affect functionality.

### **Issue: Cannot find module errors**
**Solution:** Run `pnpm install` again

### **Issue: Port 3000 already in use**
**Solution:** Kill the process or change port in `vite.config.ts`:
```ts
server: {
  port: 3001, // Change to different port
}
```

### **Issue: API calls fail with CORS error**
**Solution:** Make sure backend is running and CORS is configured:
```java
// In SecurityConfig.java
.cors(cors -> cors.configurationSource(request -> {
    CorsConfiguration config = new CorsConfiguration();
    config.setAllowedOrigins(Arrays.asList("http://localhost:3000"));
    config.setAllowedMethods(Arrays.asList("*"));
    config.setAllowedHeaders(Arrays.asList("*"));
    config.setAllowCredentials(true);
    return config;
}))
```

### **Issue: Login fails with 401**
**Solution:** Check that:
1. Backend is running
2. Database is running (PostgreSQL on port 5434)
3. User exists in database
4. Credentials are correct

### **Issue: White screen / Nothing shows**
**Solution:** 
1. Open browser console (F12)
2. Check for errors
3. Make sure all dependencies are installed
4. Try `pnpm install` again

---

## 📁 Project Structure

```
expense-iq-frontend/
├── src/
│   ├── api/              ✅ API layer complete
│   ├── components/       ✅ Core components
│   ├── constants/        ✅ All constants
│   ├── hooks/            ✅ Custom hooks
│   ├── lib/              ✅ Utilities
│   ├── pages/            ✅ Main pages
│   ├── schemas/          ✅ Zod schemas
│   ├── store/            ✅ Zustand stores
│   ├── styles/           ✅ Global styles
│   ├── types/            ✅ TypeScript types
│   ├── utils/            ✅ Helper functions
│   ├── App.tsx           ✅ Main component
│   └── main.tsx          ✅ Entry point
├── package.json          ✅ Dependencies
├── vite.config.ts        ✅ Vite config
├── tailwind.config.js    ✅ Tailwind config
└── tsconfig.json         ✅ TypeScript config
```

---

## 🎯 Available Scripts

```powershell
# Development
pnpm dev              # Start dev server

# Build
pnpm build            # Build for production
pnpm preview          # Preview production build

# Code Quality
pnpm lint             # Run ESLint
pnpm format           # Format with Prettier
```

---

## ✅ What's Working

- ✅ Authentication (Login, Register, Logout)
- ✅ Protected Routes
- ✅ JWT Token Management
- ✅ Auto Token Refresh
- ✅ Responsive Layout
- ✅ Sidebar Navigation
- ✅ Dashboard Page
- ✅ Transactions Page
- ✅ State Management (Zustand)
- ✅ API Client (Axios)
- ✅ Data Fetching (React Query)
- ✅ Form Validation (Zod)
- ✅ Toast Notifications
- ✅ TypeScript Type Safety
- ✅ TailwindCSS v4 Styling

---

## 🔜 Next Steps

After installation, you can:

1. **Add more pages** (Budgets, Goals, Reports)
2. **Create more components** (Charts, Forms, Modals)
3. **Add more features** (Dark mode, Export data)
4. **Customize styling** (Colors, fonts, spacing)
5. **Deploy to production** (Vercel, Netlify)

---

## 📚 Documentation

- **README.md** - Project overview
- **SETUP-GUIDE.md** - Detailed setup
- **FILES-CREATED.md** - Complete file list
- **INSTALLATION.md** - This file

---

## 🎉 You're Ready!

Your frontend is fully configured and ready to use!

**Quick Start:**
```powershell
pnpm install
pnpm dev
```

Open http://localhost:3000 and start building! 🚀
