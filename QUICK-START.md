# ⚡ ExpenseIQ Frontend - Quick Start

## 🚀 3 Steps to Run

### **Step 1: Install**
```powershell
cd C:\Users\ANDREW\CascadeProjects\expense-iq-frontend
pnpm install
```

### **Step 2: Run**
```powershell
pnpm dev
```

### **Step 3: Open**
```
http://localhost:3000
```

---

## ✅ That's It!

Your app is now running!

---

## 🧪 Test It

1. **Register:** Create a new account
2. **Login:** Use your credentials
3. **Dashboard:** See your stats
4. **Navigate:** Use the sidebar
5. **Logout:** Click logout button

---

## 📝 Important Files

- **Login:** `src/pages/auth/LoginPage.tsx`
- **Dashboard:** `src/pages/DashboardPage.tsx`
- **API Client:** `src/api/client.ts`
- **Auth Store:** `src/store/authStore.ts`
- **Styles:** `src/styles/globals.css`

---

## 🎨 Customize

### **Change API URL:**
Edit `.env.local`:
```env
VITE_API_BASE_URL=http://localhost:8081/api
```

### **Change Colors:**
Edit `src/styles/globals.css`:
```css
--primary: 221.2 83.2% 53.3%;
```

---

## 🐛 Troubleshooting

### **Port already in use?**
```powershell
# Change port in vite.config.ts
server: { port: 3001 }
```

### **API not working?**
1. Check backend is running on port 8081
2. Check `.env.local` has correct API URL
3. Check browser console for errors

### **Dependencies error?**
```powershell
rm -rf node_modules
pnpm install
```

---

## 📚 Documentation

- **Full Guide:** `INSTALLATION.md`
- **Complete Summary:** `COMPLETE-SUMMARY.md`
- **Setup Guide:** `SETUP-GUIDE.md`
- **README:** `README.md`

---

## 🎯 What's Next?

1. **Add shadcn/ui:** `pnpx shadcn-ui@latest init`
2. **Create more pages**
3. **Add more features**
4. **Deploy to production**

---

**Happy Coding! 🎉**
