import React, { useState, useMemo, useCallback, createContext, useContext, useEffect, useRef } from "react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import {
  Wallet, TrendingUp, TrendingDown, PiggyBank, Plus, Search, Filter,
  ArrowUpRight, ArrowDownRight, Sun, Moon, Globe, X, Trash2, Pencil,
  Copy, Target, LayoutDashboard, Receipt, PieChart as PieIcon, Settings,
  Utensils, Bus, ShoppingBag, FileText, GraduationCap, HeartPulse, Film,
  Plane, RefreshCw, Users, LineChart as LineIcon, MoreHorizontal,
  ChevronDown, Sparkles, Check, ArrowRightLeft
} from "lucide-react";

/* ============================== i18n ============================== */

const STR = {
  en: {
    dir: "ltr", langName: "EN",
    nav: { dashboard: "Dashboard", transactions: "Transactions", analytics: "Analytics", goals: "Goals", settings: "Settings" },
    appName: "Nafaqa", tagline: "Your money, beautifully organized",
    totalBalance: "Total Balance", monthSpending: "This Month Spending", monthIncome: "This Month Income",
    remainingBudget: "Remaining Budget", savingRate: "Saving Rate", dailyAvg: "Daily Avg Spending",
    weeklySpending: "Weekly Spending", recent: "Recent Transactions", insights: "Spending Insights",
    budgetProgress: "Budget Progress", viewAll: "View all", addExpense: "Add Transaction",
    search: "Search transactions…", filter: "Filter", all: "All", income: "Income", expense: "Expense",
    transfer: "Transfer", today: "Today", thisWeek: "This Week", thisMonth: "This Month",
    category: "Category", amount: "Amount", date: "Date", time: "Time", notes: "Notes",
    paymentMethod: "Payment Method", account: "Account", currency: "Currency", type: "Type",
    save: "Save", cancel: "Cancel", edit: "Edit", delete: "Delete", duplicate: "Duplicate",
    noTransactions: "No transactions yet — add your first one to get started.",
    sortNewest: "Newest first", sortOldest: "Oldest first", sortHighest: "Highest amount", sortLowest: "Lowest amount",
    monthlyBudget: "Monthly Budget Overview", ofSpent: "spent of", perCategory: "Category Budgets",
    setBudget: "Set Monthly Budget", categoryBudgets: "Category Budgets", overBudget: "over budget",
    left: "left", spentLabel: "Spent", budgetLabel: "Budget",
    analytics: "Analytics", spendingByCategory: "Spending by Category", incomeVsExpense: "Income vs Expenses",
    monthlyTrend: "Monthly Spending Trend", savingsTrend: "Savings Trend",
    goals: "Savings Goals", newGoal: "New Goal", goalName: "Goal Name", target: "Target Amount",
    current: "Current Amount", deadline: "Deadline", addFunds: "Add Funds", progress: "Progress",
    completed: "🎉 Goal reached!", estCompletion: "Est. completion",
    settings: "Settings", appearance: "Appearance", light: "Light", dark: "Dark", language: "Language",
    currencyLabel: "Currency", notifications: "Notifications", back: "Back",
    financialScore: "Financial Health Score", biggestCategory: "Biggest Expense Category",
    mostExpensiveDay: "Most Expensive Day", recommendation: "Recommendation",
    walletMethods: { cash: "Cash", card: "Card", bank: "Bank Transfer" },
    cats: { Food: "Food", Transport: "Transport", Shopping: "Shopping", Bills: "Bills", Education: "Education", Medical: "Medical", Entertainment: "Entertainment", Travel: "Travel", Subscriptions: "Subscriptions", Family: "Family", Investment: "Investment", Other: "Other", Salary: "Salary" },
    warn80: "You've spent 80% of your monthly budget.", warnFood: "You're close to your Food budget limit.",
    noExpenseToday: "No expenses recorded today — nice and quiet.",
    empty: "Nothing here yet.", required: "Required",
  },
  ar: {
    dir: "rtl", langName: "AR",
    nav: { dashboard: "الرئيسية", transactions: "المعاملات", analytics: "التحليلات", goals: "الأهداف", settings: "الإعدادات" },
    appName: "نفقة", tagline: "أموالك، منظمة بأناقة",
    totalBalance: "الرصيد الإجمالي", monthSpending: "مصروفات هذا الشهر", monthIncome: "دخل هذا الشهر",
    remainingBudget: "الميزانية المتبقية", savingRate: "نسبة الادخار", dailyAvg: "متوسط الإنفاق اليومي",
    weeklySpending: "الإنفاق الأسبوعي", recent: "أحدث المعاملات", insights: "رؤى الإنفاق",
    budgetProgress: "تقدم الميزانية", viewAll: "عرض الكل", addExpense: "إضافة معاملة",
    search: "ابحث في المعاملات…", filter: "تصفية", all: "الكل", income: "دخل", expense: "مصروف",
    transfer: "تحويل", today: "اليوم", thisWeek: "هذا الأسبوع", thisMonth: "هذا الشهر",
    category: "الفئة", amount: "المبلغ", date: "التاريخ", time: "الوقت", notes: "ملاحظات",
    paymentMethod: "طريقة الدفع", account: "الحساب", currency: "العملة", type: "النوع",
    save: "حفظ", cancel: "إلغاء", edit: "تعديل", delete: "حذف", duplicate: "تكرار",
    noTransactions: "لا توجد معاملات بعد — أضف أول معاملة لتبدأ.",
    sortNewest: "الأحدث أولاً", sortOldest: "الأقدم أولاً", sortHighest: "الأعلى مبلغًا", sortLowest: "الأقل مبلغًا",
    monthlyBudget: "نظرة على الميزانية الشهرية", ofSpent: "من", perCategory: "ميزانيات الفئات",
    setBudget: "تحديد الميزانية الشهرية", categoryBudgets: "ميزانيات الفئات", overBudget: "تجاوز الميزانية",
    left: "متبقٍ", spentLabel: "المُنفق", budgetLabel: "الميزانية",
    analytics: "التحليلات", spendingByCategory: "الإنفاق حسب الفئة", incomeVsExpense: "الدخل مقابل المصروفات",
    monthlyTrend: "اتجاه الإنفاق الشهري", savingsTrend: "اتجاه الادخار",
    goals: "أهداف الادخار", newGoal: "هدف جديد", goalName: "اسم الهدف", target: "المبلغ المستهدف",
    current: "المبلغ الحالي", deadline: "الموعد النهائي", addFunds: "إضافة مبلغ", progress: "التقدم",
    completed: "🎉 تم تحقيق الهدف!", estCompletion: "الإنجاز المتوقع",
    settings: "الإعدادات", appearance: "المظهر", light: "فاتح", dark: "داكن", language: "اللغة",
    currencyLabel: "العملة", notifications: "الإشعارات", back: "رجوع",
    financialScore: "مؤشر الصحة المالية", biggestCategory: "أكبر فئة إنفاق",
    mostExpensiveDay: "أغلى يوم", recommendation: "توصية",
    walletMethods: { cash: "نقدًا", card: "بطاقة", bank: "تحويل بنكي" },
    cats: { Food: "طعام", Transport: "مواصلات", Shopping: "تسوق", Bills: "فواتير", Education: "تعليم", Medical: "طبي", Entertainment: "ترفيه", Travel: "سفر", Subscriptions: "اشتراكات", Family: "عائلة", Investment: "استثمار", Other: "أخرى", Salary: "راتب" },
    warn80: "لقد أنفقت 80% من ميزانيتك الشهرية.", warnFood: "أنت قريب من حد ميزانية الطعام.",
    noExpenseToday: "لا توجد مصروفات مسجلة اليوم — هدوء تام.",
    empty: "لا يوجد شيء هنا بعد.", required: "مطلوب",
  },
};

const I18nCtx = createContext(null);
const useI18n = () => useContext(I18nCtx);

/* ============================== theme / data ============================== */

const CATS = [
  { key: "Food", icon: Utensils, color: "#FF9F43" },
  { key: "Transport", icon: Bus, color: "#5B8DEF" },
  { key: "Shopping", icon: ShoppingBag, color: "#EF5B9C" },
  { key: "Bills", icon: FileText, color: "#8B5CF6" },
  { key: "Education", icon: GraduationCap, color: "#22C1C3" },
  { key: "Medical", icon: HeartPulse, color: "#FF6B6B" },
  { key: "Entertainment", icon: Film, color: "#FFC93C" },
  { key: "Travel", icon: Plane, color: "#4ECDC4" },
  { key: "Subscriptions", icon: RefreshCw, color: "#A78BFA" },
  { key: "Family", icon: Users, color: "#38BDF8" },
  { key: "Investment", icon: LineIcon, color: "#34D399" },
  { key: "Other", icon: MoreHorizontal, color: "#94A3B8" },
];
const catMeta = (key) => CATS.find((c) => c.key === key) || CATS[CATS.length - 1];

const uid = () => Math.random().toString(36).slice(2, 10);
const todayISO = () => new Date().toISOString().slice(0, 10);
const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };

const seedTx = [
  { id: uid(), type: "expense", category: "Food", amount: 245, date: daysAgo(0), time: "13:20", notes: "Lunch with friends", method: "card" },
  { id: uid(), type: "expense", category: "Transport", amount: 60, date: daysAgo(0), time: "09:05", notes: "Uber", method: "card" },
  { id: uid(), type: "income", category: "Salary", amount: 15000, date: daysAgo(2), time: "10:00", notes: "Monthly salary", method: "bank" },
  { id: uid(), type: "expense", category: "Subscriptions", amount: 150, date: daysAgo(1), time: "00:00", notes: "Netflix", method: "card" },
  { id: uid(), type: "expense", category: "Shopping", amount: 890, date: daysAgo(3), time: "17:40", notes: "New shoes", method: "cash" },
  { id: uid(), type: "expense", category: "Bills", amount: 420, date: daysAgo(4), time: "08:15", notes: "Electricity", method: "bank" },
  { id: uid(), type: "expense", category: "Entertainment", amount: 180, date: daysAgo(5), time: "20:00", notes: "Cinema", method: "card" },
  { id: uid(), type: "expense", category: "Medical", amount: 300, date: daysAgo(6), time: "11:30", notes: "Pharmacy", method: "cash" },
  { id: uid(), type: "expense", category: "Food", amount: 130, date: daysAgo(7), time: "19:10", notes: "Groceries", method: "card" },
  { id: uid(), type: "expense", category: "Travel", amount: 1200, date: daysAgo(9), time: "06:00", notes: "Train tickets", method: "bank" },
  { id: uid(), type: "expense", category: "Family", amount: 500, date: daysAgo(10), time: "15:00", notes: "Gift", method: "cash" },
  { id: uid(), type: "expense", category: "Food", amount: 95, date: daysAgo(12), time: "12:45", notes: "Coffee", method: "card" },
  { id: uid(), type: "income", category: "Investment", amount: 800, date: daysAgo(14), time: "10:00", notes: "Dividends", method: "bank" },
  { id: uid(), type: "expense", category: "Transport", amount: 220, date: daysAgo(15), time: "07:30", notes: "Fuel", method: "card" },
  { id: uid(), type: "expense", category: "Other", amount: 75, date: daysAgo(18), time: "16:00", notes: "Misc", method: "cash" },
];

const seedGoals = [
  { id: uid(), name: { en: "New Laptop", ar: "لابتوب جديد" }, target: 30000, current: 18500, deadline: daysAgo(-90) },
  { id: uid(), name: { en: "Umrah Trip", ar: "رحلة عمرة" }, target: 25000, current: 25000, deadline: daysAgo(-10) },
  { id: uid(), name: { en: "Emergency Fund", ar: "صندوق طوارئ" }, target: 20000, current: 6200, deadline: daysAgo(-200) },
];

/* ============================== glass primitives ============================== */

const GlassCard = ({ className = "", children, dark, ...rest }) => (
  <div
    className={`relative rounded-[28px] border backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-500 ${
      dark ? "bg-white/[0.06] border-white/[0.10]" : "bg-white/60 border-white/70"
    } ${className}`}
    {...rest}
  >
    <div className={`pointer-events-none absolute inset-0 rounded-[28px] ${dark ? "bg-gradient-to-br from-white/[0.06] to-transparent" : "bg-gradient-to-br from-white/40 to-transparent"}`} />
    <div className="relative">{children}</div>
  </div>
);

const GhostButton = ({ dark, active, className = "", ...rest }) => (
  <button
    className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 border ${
      active
        ? dark ? "bg-white/15 border-white/20 text-white" : "bg-white/80 border-white shadow-sm text-slate-900"
        : dark ? "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10" : "bg-white/30 border-white/40 text-slate-600 hover:bg-white/50"
    } ${className}`}
    {...rest}
  />
);

const PrimaryButton = ({ className = "", ...rest }) => (
  <button
    className={`px-5 py-2.5 rounded-2xl text-sm font-semibold text-white bg-gradient-to-br from-[#5B8DEF] via-[#8B6BF2] to-[#22C1C3] shadow-[0_8px_24px_rgba(99,102,241,0.35)] hover:shadow-[0_10px_30px_rgba(99,102,241,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 ${className}`}
    {...rest}
  />
);

/* ============================== app ============================== */

const CURRENCY = "EGP";
const fmt = (n) => `${n < 0 ? "-" : ""}${Math.abs(n).toLocaleString(undefined, { maximumFractionDigits: 0 })} ${CURRENCY}`;

const STORE_KEY = "nafaqa:v1";
function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function useStored(key, fallback) {
  const stored = loadStore();
  const [value, setValue] = useState(stored && stored[key] !== undefined ? stored[key] : fallback);
  return [value, setValue];
}

export default function FinanceApp() {
  const [lang, setLang] = useStored("lang", "en");
  const [dark, setDark] = useStored("dark", true);
  const [page, setPage] = useState("dashboard");
  const [tx, setTx] = useStored("tx", seedTx);
  const [goals, setGoals] = useStored("goals", seedGoals);
  const [monthlyBudget, setMonthlyBudget] = useStored("monthlyBudget", 8000);
  const [catBudgets, setCatBudgets] = useStored("catBudgets", { Food: 1500, Transport: 800, Shopping: 1000, Entertainment: 500 });
  const [showAdd, setShowAdd] = useState(false);
  const [editTx, setEditTx] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ lang, dark, tx, goals, monthlyBudget, catBudgets }));
    } catch {}
  }, [lang, dark, tx, goals, monthlyBudget, catBudgets]);

  const t = STR[lang];
  const dirProps = { dir: t.dir, lang };

  useEffect(() => {
    document.documentElement.setAttribute("dir", t.dir);
  }, [t.dir]);

  const [installEvent, setInstallEvent] = useState(null);
  const [showInstall, setShowInstall] = useState(false);
  useEffect(() => {
    const handler = (e) => { e.preventDefault(); setInstallEvent(e); setShowInstall(true); };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);
  const doInstall = async () => {
    if (!installEvent) return;
    installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
    setShowInstall(false);
  };

  const addTx = useCallback((entry) => {
    setTx((prev) => (entry.id ? prev.map((x) => (x.id === entry.id ? entry : x)) : [{ ...entry, id: uid() }, ...prev]));
  }, []);
  const deleteTx = useCallback((id) => setTx((prev) => prev.filter((x) => x.id !== id)), []);
  const duplicateTx = useCallback((item) => setTx((prev) => [{ ...item, id: uid(), date: todayISO() }, ...prev]), []);

  const totals = useMemo(() => {
    const income = tx.filter((x) => x.type === "income").reduce((s, x) => s + x.amount, 0);
    const expense = tx.filter((x) => x.type === "expense").reduce((s, x) => s + x.amount, 0);
    const balance = income - expense;
    const now = new Date();
    const monthTx = tx.filter((x) => new Date(x.date).getMonth() === now.getMonth());
    const monthExpense = monthTx.filter((x) => x.type === "expense").reduce((s, x) => s + x.amount, 0);
    const monthIncome = monthTx.filter((x) => x.type === "income").reduce((s, x) => s + x.amount, 0);
    const remaining = monthlyBudget - monthExpense;
    const savingRate = monthIncome > 0 ? Math.max(0, ((monthIncome - monthExpense) / monthIncome) * 100) : 0;
    const dayOfMonth = now.getDate();
    const dailyAvg = monthExpense / Math.max(1, dayOfMonth);
    return { income, expense, balance, monthExpense, monthIncome, remaining, savingRate, dailyAvg };
  }, [tx, monthlyBudget]);

  const weekly = useMemo(() => {
    const days = [...Array(7)].map((_, i) => daysAgo(6 - i));
    const dayNames = t.dir === "rtl"
      ? ["أحد", "إثن", "ثلا", "أرب", "خمي", "جمع", "سبت"]
      : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return days.map((d) => {
      const amt = tx.filter((x) => x.date === d && x.type === "expense").reduce((s, x) => s + x.amount, 0);
      return { name: dayNames[new Date(d).getDay()], amount: amt };
    });
  }, [tx, t.dir]);

  const byCategory = useMemo(() => {
    const map = {};
    tx.filter((x) => x.type === "expense").forEach((x) => { map[x.category] = (map[x.category] || 0) + x.amount; });
    return Object.entries(map)
      .map(([key, value]) => ({ key, name: t.cats[key] || key, value, color: catMeta(key).color }))
      .sort((a, b) => b.value - a.value);
  }, [tx, t]);

  const monthlyTrend = useMemo(() => {
    const monthNamesEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthNamesAr = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    const names = t.dir === "rtl" ? monthNamesAr : monthNamesEn;
    const now = new Date();
    const arr = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthTx = tx.filter((x) => {
        const xd = new Date(x.date);
        return xd.getMonth() === d.getMonth() && xd.getFullYear() === d.getFullYear();
      });
      const expense = monthTx.filter((x) => x.type === "expense").reduce((s, x) => s + x.amount, 0);
      const income = monthTx.filter((x) => x.type === "income").reduce((s, x) => s + x.amount, 0);
      arr.push({ name: names[d.getMonth()], expense, income });
    }
    return arr;
  }, [tx, t.dir]);

  const insights = useMemo(() => {
    const biggest = byCategory[0];
    const dayMap = {};
    tx.filter((x) => x.type === "expense").forEach((x) => { dayMap[x.date] = (dayMap[x.date] || 0) + x.amount; });
    const mostExpensiveDay = Object.entries(dayMap).sort((a, b) => b[1] - a[1])[0];
    const score = Math.max(0, Math.min(100, Math.round(60 + totals.savingRate / 3 - (totals.monthExpense > monthlyBudget ? 20 : 0))));
    return { biggest, mostExpensiveDay, score };
  }, [byCategory, tx, totals, monthlyBudget]);

  const budgetPct = Math.min(100, Math.round((totals.monthExpense / Math.max(1, monthlyBudget)) * 100));

  const themeBg = dark
    ? "bg-[#0B0E1A] text-white"
    : "bg-[#EEF2FB] text-slate-900";

  return (
    <I18nCtx.Provider value={{ t, lang }}>
      <div {...dirProps} className={`min-h-screen w-full ${themeBg} relative overflow-x-hidden font-[system-ui]`} style={{ fontFamily: t.dir === "rtl" ? "'Tahoma','Segoe UI',system-ui,sans-serif" : "'SF Pro Display','Inter',system-ui,sans-serif" }}>
        <AnimatedBackground dark={dark} />

        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pb-28 lg:pb-10">
          <TopBar
            dark={dark} setDark={setDark} lang={lang} setLang={setLang}
            page={page} setPage={setPage} onAdd={() => { setEditTx(null); setShowAdd(true); }}
          />

          {page === "dashboard" && (
            <Dashboard
              dark={dark} totals={totals} weekly={weekly} tx={tx} insights={insights}
              budgetPct={budgetPct} monthlyBudget={monthlyBudget}
              onSeeAll={() => setPage("transactions")}
              onAdd={() => { setEditTx(null); setShowAdd(true); }}
            />
          )}

          {page === "transactions" && (
            <TransactionsPage
              dark={dark} tx={tx} onEdit={(item) => { setEditTx(item); setShowAdd(true); }}
              onDelete={deleteTx} onDuplicate={duplicateTx}
              onAdd={() => { setEditTx(null); setShowAdd(true); }}
            />
          )}

          {page === "analytics" && (
            <AnalyticsPage dark={dark} byCategory={byCategory} monthlyTrend={monthlyTrend} weekly={weekly} insights={insights} totals={totals} />
          )}

          {page === "goals" && (
            <GoalsPage dark={dark} goals={goals} setGoals={setGoals} />
          )}

          {page === "settings" && (
            <SettingsPage
              dark={dark} setDark={setDark} lang={lang} setLang={setLang}
              monthlyBudget={monthlyBudget} setMonthlyBudget={setMonthlyBudget}
              catBudgets={catBudgets} setCatBudgets={setCatBudgets}
            />
          )}
        </div>

        <MobileNav dark={dark} page={page} setPage={setPage} />

        {showInstall && (
          <InstallBanner dark={dark} onInstall={doInstall} onDismiss={() => setShowInstall(false)} />
        )}

        {showAdd && (
          <TxModal
            dark={dark} initial={editTx}
            onClose={() => setShowAdd(false)}
            onSave={(entry) => { addTx(entry); setShowAdd(false); }}
          />
        )}
      </div>
    </I18nCtx.Provider>
  );
}

/* ============================== background ============================== */

function AnimatedBackground({ dark }) {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className={`absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full blur-[120px] opacity-40 animate-[float1_16s_ease-in-out_infinite] ${dark ? "bg-[#5B8DEF]" : "bg-[#A5C4FF]"}`} />
      <div className={`absolute top-1/3 -right-32 w-[440px] h-[440px] rounded-full blur-[120px] opacity-30 animate-[float2_20s_ease-in-out_infinite] ${dark ? "bg-[#8B6BF2]" : "bg-[#D6BBFB]"}`} />
      <div className={`absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full blur-[120px] opacity-30 animate-[float1_24s_ease-in-out_infinite_reverse] ${dark ? "bg-[#22C1C3]" : "bg-[#9FEAEB]"}`} />
      <style>{`
        @keyframes float1 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(60px,40px)} }
        @keyframes float2 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-50px,60px)} }
      `}</style>
    </div>
  );
}

/* ============================== install banner ============================== */

function InstallBanner({ dark, onInstall, onDismiss }) {
  const { t } = useI18n();
  const label = t.dir === "rtl" ? "ثبّت التطبيق على شاشتك الرئيسية" : "Install this app on your home screen";
  const cta = t.dir === "rtl" ? "تثبيت" : "Install";
  return (
    <div className="fixed bottom-24 lg:bottom-6 left-4 right-4 z-40 flex justify-center animate-[fadein_0.4s_ease]">
      <GlassCard dark={dark} className="flex items-center gap-3 px-4 py-3 max-w-md w-full">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#5B8DEF] to-[#22C1C3] flex items-center justify-center shrink-0">
          <Sparkles size={16} className="text-white" />
        </div>
        <span className="text-sm flex-1">{label}</span>
        <PrimaryButton onClick={onInstall} className="px-3.5 py-2 text-xs">{cta}</PrimaryButton>
        <button onClick={onDismiss} className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${dark ? "hover:bg-white/10" : "hover:bg-slate-100"}`}>
          <X size={14} />
        </button>
      </GlassCard>
    </div>
  );
}

/* ============================== top bar / nav ============================== */

function TopBar({ dark, setDark, lang, setLang, page, setPage, onAdd }) {
  const { t } = useI18n();
  const navItems = [
    { key: "dashboard", label: t.nav.dashboard, icon: LayoutDashboard },
    { key: "transactions", label: t.nav.transactions, icon: Receipt },
    { key: "analytics", label: t.nav.analytics, icon: PieIcon },
    { key: "goals", label: t.nav.goals, icon: Target },
    { key: "settings", label: t.nav.settings, icon: Settings },
  ];
  return (
    <div className="pt-6 pb-4 flex items-center justify-between gap-3 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#5B8DEF] to-[#22C1C3] flex items-center justify-center shadow-lg shadow-blue-500/30">
          <Sparkles size={18} className="text-white" />
        </div>
        <div className="hidden sm:block">
          <div className="font-bold text-lg leading-tight">{t.appName}</div>
          <div className={`text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>{t.tagline}</div>
        </div>
      </div>

      <GlassCard dark={dark} className="hidden lg:flex items-center gap-1 px-1.5 py-1.5">
        {navItems.map((n) => (
          <GhostButton key={n.key} dark={dark} active={page === n.key} onClick={() => setPage(n.key)} className="flex items-center gap-2">
            <n.icon size={16} /> {n.label}
          </GhostButton>
        ))}
      </GlassCard>

      <div className="flex items-center gap-2">
        <PrimaryButton onClick={onAdd} className="hidden sm:flex items-center gap-2">
          <Plus size={16} /> {t.addExpense}
        </PrimaryButton>
        <button
          onClick={() => setLang(lang === "en" ? "ar" : "en")}
          className={`w-10 h-10 rounded-2xl flex items-center justify-center border backdrop-blur-xl transition-all ${dark ? "bg-white/5 border-white/10 hover:bg-white/10" : "bg-white/50 border-white/60 hover:bg-white/80"}`}
          title="Language"
        >
          <Globe size={17} />
        </button>
        <button
          onClick={() => setDark(!dark)}
          className={`w-10 h-10 rounded-2xl flex items-center justify-center border backdrop-blur-xl transition-all ${dark ? "bg-white/5 border-white/10 hover:bg-white/10" : "bg-white/50 border-white/60 hover:bg-white/80"}`}
          title="Theme"
        >
          {dark ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </div>
  );
}

function MobileNav({ dark, page, setPage }) {
  const { t } = useI18n();
  const items = [
    { key: "dashboard", label: t.nav.dashboard, icon: LayoutDashboard },
    { key: "transactions", label: t.nav.transactions, icon: Receipt },
    { key: "analytics", label: t.nav.analytics, icon: PieIcon },
    { key: "goals", label: t.nav.goals, icon: Target },
    { key: "settings", label: t.nav.settings, icon: Settings },
  ];
  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 lg:hidden">
      <GlassCard dark={dark} className="flex items-center justify-between px-2 py-2">
        {items.map((it) => (
          <button
            key={it.key}
            onClick={() => setPage(it.key)}
            className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-2xl transition-all ${
              page === it.key ? (dark ? "text-white bg-white/10" : "text-slate-900 bg-white/70") : dark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            <it.icon size={18} />
            <span className="text-[10px] font-medium">{it.label}</span>
          </button>
        ))}
      </GlassCard>
    </div>
  );
}

/* ============================== dashboard ============================== */

function StatCard({ dark, icon: Icon, label, value, sub, accent }) {
  return (
    <GlassCard dark={dark} className="p-5 hover:-translate-y-1 transition-transform duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${accent}22` }}>
          <Icon size={18} style={{ color: accent }} />
        </div>
      </div>
      <div className={`text-xs mb-1 ${dark ? "text-slate-400" : "text-slate-500"}`}>{label}</div>
      <div className="text-2xl font-bold tracking-tight">{value}</div>
      {sub && <div className={`text-xs mt-1 ${dark ? "text-slate-400" : "text-slate-500"}`}>{sub}</div>}
    </GlassCard>
  );
}

function Dashboard({ dark, totals, weekly, tx, insights, budgetPct, monthlyBudget, onSeeAll, onAdd }) {
  const { t } = useI18n();
  const recent = tx.slice(0, 5);
  const noExpenseToday = !tx.some((x) => x.date === todayISO() && x.type === "expense");

  return (
    <div className="space-y-5 animate-[fadein_0.5s_ease]">
      <style>{`@keyframes fadein{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard dark={dark} icon={Wallet} label={t.totalBalance} value={fmt(totals.balance)} accent="#5B8DEF" />
        <StatCard dark={dark} icon={TrendingDown} label={t.monthSpending} value={fmt(totals.monthExpense)} accent="#EF5B9C" />
        <StatCard dark={dark} icon={TrendingUp} label={t.monthIncome} value={fmt(totals.monthIncome)} accent="#34D399" />
        <StatCard dark={dark} icon={PiggyBank} label={t.savingRate} value={`${totals.savingRate.toFixed(0)}%`} accent="#8B6BF2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <GlassCard dark={dark} className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold">{t.weeklySpending}</h3>
            <span className={`text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>{t.dailyAvg}: {fmt(totals.dailyAvg)}</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weekly}>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5B8DEF" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#5B8DEF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#ffffff15" : "#00000010"} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: dark ? "#94a3b8" : "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: dark ? "#94a3b8" : "#64748b" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 16, border: "none", background: dark ? "#1a1f33" : "#fff", color: dark ? "#fff" : "#000" }} formatter={(v) => fmt(v)} />
              <Area type="monotone" dataKey="amount" stroke="#5B8DEF" strokeWidth={3} fill="url(#grad1)" animationDuration={800} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard dark={dark} className="p-6 flex flex-col">
          <h3 className="font-semibold mb-5">{t.budgetProgress}</h3>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative w-36 h-36">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="52" fill="none" stroke={dark ? "#ffffff15" : "#00000010"} strokeWidth="12" />
                <circle
                  cx="60" cy="60" r="52" fill="none"
                  stroke={budgetPct > 90 ? "#EF5B9C" : "url(#ringgrad)"} strokeWidth="12" strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 52} strokeDashoffset={2 * Math.PI * 52 * (1 - budgetPct / 100)}
                  style={{ transition: "stroke-dashoffset 1s ease" }}
                />
                <defs>
                  <linearGradient id="ringgrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#5B8DEF" />
                    <stop offset="100%" stopColor="#22C1C3" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold">{budgetPct}%</span>
              </div>
            </div>
            <div className={`text-xs mt-4 text-center ${dark ? "text-slate-400" : "text-slate-500"}`}>
              {fmt(totals.monthExpense)} {t.ofSpent} {fmt(monthlyBudget)}
            </div>
            {budgetPct >= 80 && (
              <div className={`mt-3 text-xs px-3 py-2 rounded-xl text-center ${dark ? "bg-amber-400/10 text-amber-300" : "bg-amber-50 text-amber-700"}`}>
                ⚠️ {t.warn80}
              </div>
            )}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <GlassCard dark={dark} className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">{t.recent}</h3>
            <button onClick={onSeeAll} className={`text-xs font-medium ${dark ? "text-blue-300" : "text-blue-600"}`}>{t.viewAll}</button>
          </div>
          <div className="space-y-1">
            {recent.length === 0 && <p className={`text-sm py-6 text-center ${dark ? "text-slate-400" : "text-slate-500"}`}>{t.noTransactions}</p>}
            {recent.map((item) => <TxRow key={item.id} item={item} dark={dark} compact />)}
          </div>
        </GlassCard>

        <GlassCard dark={dark} className="p-6">
          <h3 className="font-semibold mb-4">{t.insights}</h3>
          <div className="space-y-3 text-sm">
            {insights.biggest && (
              <InsightRow dark={dark} icon={ShoppingBag} color={insights.biggest.color}
                label={t.biggestCategory} value={`${insights.biggest.name} · ${fmt(insights.biggest.value)}`} />
            )}
            <InsightRow dark={dark} icon={Sparkles} color="#8B6BF2" label={t.financialScore} value={`${insights.score} / 100`} />
            {noExpenseToday && (
              <div className={`text-xs px-3 py-2.5 rounded-xl ${dark ? "bg-emerald-400/10 text-emerald-300" : "bg-emerald-50 text-emerald-700"}`}>
                ✅ {t.noExpenseToday}
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function InsightRow({ dark, icon: Icon, color, label, value }) {
  return (
    <div className={`flex items-center gap-3 p-3 rounded-2xl ${dark ? "bg-white/5" : "bg-white/50"}`}>
      <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}22` }}>
        <Icon size={16} style={{ color }} />
      </div>
      <div className="min-w-0">
        <div className={`text-[11px] ${dark ? "text-slate-400" : "text-slate-500"}`}>{label}</div>
        <div className="font-medium truncate">{value}</div>
      </div>
    </div>
  );
}

/* ============================== transaction row ============================== */

function TxRow({ item, dark, compact, onEdit, onDelete, onDuplicate }) {
  const { t } = useI18n();
  const isIncome = item.type === "income";
  const meta = catMeta(item.category);
  const Icon = meta.icon;
  const [open, setOpen] = useState(false);

  return (
    <div className={`group flex items-center gap-3 p-3 rounded-2xl transition-colors ${dark ? "hover:bg-white/5" : "hover:bg-white/60"}`}>
      <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style={{ background: `${meta.color}22` }}>
        {isIncome ? <ArrowDownRight size={18} style={{ color: "#34D399" }} /> : <Icon size={18} style={{ color: meta.color }} />}
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-medium truncate">{item.notes || t.cats[item.category] || item.category}</div>
        <div className={`text-xs truncate ${dark ? "text-slate-400" : "text-slate-500"}`}>
          {t.cats[item.category] || item.category} · {item.date}
        </div>
      </div>
      <div className={`font-semibold shrink-0 ${isIncome ? "text-emerald-400" : ""}`}>
        {isIncome ? "+" : "-"}{fmt(item.amount)}
      </div>
      {!compact && (
        <div className="relative shrink-0">
          <button onClick={() => setOpen((v) => !v)} className={`w-8 h-8 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity ${dark ? "hover:bg-white/10" : "hover:bg-white/70"}`}>
            <MoreHorizontal size={16} />
          </button>
          {open && (
            <div className={`absolute end-0 top-9 z-20 w-36 rounded-2xl border backdrop-blur-2xl shadow-xl overflow-hidden ${dark ? "bg-[#161b2e]/95 border-white/10" : "bg-white/95 border-white/60"}`}>
              <button onClick={() => { onEdit(item); setOpen(false); }} className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm ${dark ? "hover:bg-white/10" : "hover:bg-slate-100"}`}><Pencil size={14} />{t.edit}</button>
              <button onClick={() => { onDuplicate(item); setOpen(false); }} className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm ${dark ? "hover:bg-white/10" : "hover:bg-slate-100"}`}><Copy size={14} />{t.duplicate}</button>
              <button onClick={() => { onDelete(item.id); setOpen(false); }} className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm text-rose-400 ${dark ? "hover:bg-white/10" : "hover:bg-slate-100"}`}><Trash2 size={14} />{t.delete}</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================== transactions page ============================== */

function TransactionsPage({ dark, tx, onEdit, onDelete, onDuplicate, onAdd }) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const filtered = useMemo(() => {
    let arr = tx.filter((x) => {
      const q = query.trim().toLowerCase();
      const matchQ = !q || [x.notes, x.category, String(x.amount), x.date, x.method].join(" ").toLowerCase().includes(q);
      const matchType = typeFilter === "all" || x.type === typeFilter;
      return matchQ && matchType;
    });
    arr = [...arr].sort((a, b) => {
      if (sortBy === "newest") return new Date(b.date) - new Date(a.date);
      if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
      if (sortBy === "highest") return b.amount - a.amount;
      if (sortBy === "lowest") return a.amount - b.amount;
      return 0;
    });
    return arr;
  }, [tx, query, typeFilter, sortBy]);

  return (
    <div className="space-y-5 animate-[fadein_0.5s_ease]">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <h2 className="text-xl font-bold">{t.nav.transactions}</h2>
        <PrimaryButton onClick={onAdd} className="flex items-center gap-2 self-start sm:self-auto">
          <Plus size={16} /> {t.addExpense}
        </PrimaryButton>
      </div>

      <GlassCard dark={dark} className="p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className={`flex-1 flex items-center gap-2 px-4 py-2.5 rounded-2xl border ${dark ? "bg-white/5 border-white/10" : "bg-white/60 border-white/60"}`}>
            <Search size={16} className={dark ? "text-slate-400" : "text-slate-500"} />
            <input
              value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search}
              className="bg-transparent outline-none text-sm w-full placeholder:text-slate-400"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {["all", "income", "expense"].map((f) => (
              <GhostButton key={f} dark={dark} active={typeFilter === f} onClick={() => setTypeFilter(f)} className="shrink-0">
                {t[f]}
              </GhostButton>
            ))}
            <select
              value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              className={`rounded-2xl px-3 text-sm border outline-none shrink-0 ${dark ? "bg-white/5 border-white/10 text-white" : "bg-white/60 border-white/60"}`}
            >
              <option value="newest">{t.sortNewest}</option>
              <option value="oldest">{t.sortOldest}</option>
              <option value="highest">{t.sortHighest}</option>
              <option value="lowest">{t.sortLowest}</option>
            </select>
          </div>
        </div>
      </GlassCard>

      <GlassCard dark={dark} className="p-3 sm:p-4">
        {filtered.length === 0 ? (
          <p className={`text-sm py-10 text-center ${dark ? "text-slate-400" : "text-slate-500"}`}>{t.noTransactions}</p>
        ) : (
          <div className="space-y-1">
            {filtered.map((item) => (
              <TxRow key={item.id} item={item} dark={dark} onEdit={onEdit} onDelete={onDelete} onDuplicate={onDuplicate} />
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}

/* ============================== analytics page ============================== */

function AnalyticsPage({ dark, byCategory, monthlyTrend, weekly, insights, totals }) {
  const { t } = useI18n();
  const tooltipStyle = { borderRadius: 16, border: "none", background: dark ? "#1a1f33" : "#fff", color: dark ? "#fff" : "#000" };
  const axisTick = { fontSize: 12, fill: dark ? "#94a3b8" : "#64748b" };

  return (
    <div className="space-y-5 animate-[fadein_0.5s_ease]">
      <h2 className="text-xl font-bold">{t.analytics}</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard dark={dark} className="p-6">
          <h3 className="font-semibold mb-4">{t.spendingByCategory}</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={byCategory} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={3} animationDuration={800}>
                {byCategory.map((entry, i) => <Cell key={i} fill={entry.color} stroke="none" />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => fmt(v)} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard dark={dark} className="p-6">
          <h3 className="font-semibold mb-4">{t.incomeVsExpense}</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#ffffff15" : "#00000010"} vertical={false} />
              <XAxis dataKey="name" tick={axisTick} axisLine={false} tickLine={false} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => fmt(v)} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="income" fill="#34D399" radius={[8, 8, 0, 0]} name={t.income} animationDuration={800} />
              <Bar dataKey="expense" fill="#EF5B9C" radius={[8, 8, 0, 0]} name={t.expense} animationDuration={800} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard dark={dark} className="p-6 lg:col-span-2">
          <h3 className="font-semibold mb-4">{t.monthlyTrend}</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#ffffff15" : "#00000010"} vertical={false} />
              <XAxis dataKey="name" tick={axisTick} axisLine={false} tickLine={false} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => fmt(v)} />
              <Line type="monotone" dataKey="expense" stroke="#5B8DEF" strokeWidth={3} dot={{ r: 4 }} animationDuration={800} name={t.expense} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard dark={dark} icon={Sparkles} label={t.financialScore} value={`${insights.score}/100`} accent="#8B6BF2" />
        {insights.biggest && <StatCard dark={dark} icon={ShoppingBag} label={t.biggestCategory} value={insights.biggest.name} sub={fmt(insights.biggest.value)} accent={insights.biggest.color} />}
        {insights.mostExpensiveDay && <StatCard dark={dark} icon={TrendingUp} label={t.mostExpensiveDay} value={insights.mostExpensiveDay[0]} sub={fmt(insights.mostExpensiveDay[1])} accent="#EF5B9C" />}
      </div>
    </div>
  );
}

/* ============================== goals page ============================== */

function GoalsPage({ dark, goals, setGoals }) {
  const { t, lang } = useI18n();
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({ name: "", target: "", deadline: "" });

  const addGoal = () => {
    if (!form.name || !form.target) return;
    setGoals((prev) => [...prev, { id: uid(), name: { en: form.name, ar: form.name }, target: Number(form.target), current: 0, deadline: form.deadline || daysAgo(-60) }]);
    setForm({ name: "", target: "", deadline: "" });
    setShowNew(false);
  };

  const addFunds = (id, amt) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, current: Math.min(g.target, g.current + amt) } : g)));
  };

  return (
    <div className="space-y-5 animate-[fadein_0.5s_ease]">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">{t.goals}</h2>
        <PrimaryButton onClick={() => setShowNew(true)} className="flex items-center gap-2"><Plus size={16} />{t.newGoal}</PrimaryButton>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {goals.map((g) => {
          const pct = Math.min(100, Math.round((g.current / g.target) * 100));
          const done = pct >= 100;
          return (
            <GlassCard key={g.id} dark={dark} className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#5B8DEF]/30 to-[#22C1C3]/30">
                  <Target size={18} className="text-[#5B8DEF]" />
                </div>
                {done && <span className="text-xs font-semibold text-emerald-400">{t.completed}</span>}
              </div>
              <div className="font-semibold mb-1">{g.name[lang] || g.name.en}</div>
              <div className={`text-xs mb-3 ${dark ? "text-slate-400" : "text-slate-500"}`}>{fmt(g.current)} / {fmt(g.target)}</div>
              <div className={`h-2.5 rounded-full overflow-hidden ${dark ? "bg-white/10" : "bg-slate-200"}`}>
                <div className="h-full rounded-full bg-gradient-to-r from-[#5B8DEF] to-[#22C1C3] transition-all duration-700" style={{ width: `${pct}%` }} />
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className={`text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>{pct}% · {t.deadline}: {g.deadline}</span>
                {!done && (
                  <button onClick={() => addFunds(g.id, Math.round(g.target * 0.1))} className={`text-xs font-medium px-3 py-1.5 rounded-xl ${dark ? "bg-white/10 hover:bg-white/15" : "bg-white/70 hover:bg-white"}`}>
                    + {t.addFunds}
                  </button>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>

      {showNew && (
        <ModalShell dark={dark} title={t.newGoal} onClose={() => setShowNew(false)}>
          <Field dark={dark} label={t.goalName}><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls(dark)} /></Field>
          <Field dark={dark} label={t.target}><input type="number" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} className={inputCls(dark)} /></Field>
          <Field dark={dark} label={t.deadline}><input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className={inputCls(dark)} /></Field>
          <div className="flex gap-3 pt-2">
            <PrimaryButton onClick={addGoal} className="flex-1">{t.save}</PrimaryButton>
            <GhostButton dark={dark} onClick={() => setShowNew(false)} className="flex-1">{t.cancel}</GhostButton>
          </div>
        </ModalShell>
      )}
    </div>
  );
}

/* ============================== settings page ============================== */

function SettingsPage({ dark, setDark, lang, setLang, monthlyBudget, setMonthlyBudget, catBudgets, setCatBudgets }) {
  const { t } = useI18n();
  return (
    <div className="space-y-5 animate-[fadein_0.5s_ease] max-w-2xl">
      <h2 className="text-xl font-bold">{t.settings}</h2>

      <GlassCard dark={dark} className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <span className="font-medium">{t.appearance}</span>
          <div className="flex gap-2">
            <GhostButton dark={dark} active={!dark} onClick={() => setDark(false)}>{t.light}</GhostButton>
            <GhostButton dark={dark} active={dark} onClick={() => setDark(true)}>{t.dark}</GhostButton>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-medium">{t.language}</span>
          <div className="flex gap-2">
            <GhostButton dark={dark} active={lang === "en"} onClick={() => setLang("en")}>English</GhostButton>
            <GhostButton dark={dark} active={lang === "ar"} onClick={() => setLang("ar")}>العربية</GhostButton>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-medium">{t.currencyLabel}</span>
          <span className={dark ? "text-slate-400" : "text-slate-500"}>{CURRENCY}</span>
        </div>
      </GlassCard>

      <GlassCard dark={dark} className="p-6 space-y-4">
        <h3 className="font-semibold">{t.setBudget}</h3>
        <Field dark={dark} label={t.monthlyBudget}>
          <input type="number" value={monthlyBudget} onChange={(e) => setMonthlyBudget(Number(e.target.value) || 0)} className={inputCls(dark)} />
        </Field>
      </GlassCard>

      <GlassCard dark={dark} className="p-6 space-y-4">
        <h3 className="font-semibold">{t.categoryBudgets}</h3>
        {CATS.slice(0, 6).map((c) => (
          <div key={c.key} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${c.color}22` }}>
              <c.icon size={14} style={{ color: c.color }} />
            </div>
            <span className="text-sm flex-1">{t.cats[c.key]}</span>
            <input
              type="number" value={catBudgets[c.key] || ""} placeholder="—"
              onChange={(e) => setCatBudgets({ ...catBudgets, [c.key]: Number(e.target.value) || 0 })}
              className={`${inputCls(dark)} w-28 text-end`}
            />
          </div>
        ))}
      </GlassCard>
    </div>
  );
}

/* ============================== modal / form primitives ============================== */

function ModalShell({ dark, title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full sm:max-w-md rounded-t-[32px] sm:rounded-[32px] border backdrop-blur-2xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto animate-[slideup_0.35s_ease] ${dark ? "bg-[#141830]/95 border-white/10 text-white" : "bg-white/90 border-white/70 text-slate-900"}`}>
        <style>{`@keyframes slideup{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}`}</style>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold">{title}</h3>
          <button onClick={onClose} className={`w-8 h-8 rounded-xl flex items-center justify-center ${dark ? "hover:bg-white/10" : "hover:bg-slate-100"}`}><X size={16} /></button>
        </div>
        <div className="space-y-4">{children}</div>
      </div>
    </div>
  );
}

const inputCls = (dark) => `w-full rounded-xl px-3.5 py-2.5 text-sm border outline-none transition-colors ${dark ? "bg-white/5 border-white/10 focus:border-white/30 text-white" : "bg-white/70 border-white/60 focus:border-slate-300"}`;

function Field({ dark, label, children }) {
  return (
    <label className="block">
      <span className={`text-xs font-medium mb-1.5 block ${dark ? "text-slate-400" : "text-slate-500"}`}>{label}</span>
      {children}
    </label>
  );
}

function TxModal({ dark, initial, onClose, onSave }) {
  const { t } = useI18n();
  const [type, setType] = useState(initial?.type || "expense");
  const [category, setCategory] = useState(initial?.category || "Food");
  const [amount, setAmount] = useState(initial?.amount || "");
  const [date, setDate] = useState(initial?.date || todayISO());
  const [time, setTime] = useState(initial?.time || "12:00");
  const [notes, setNotes] = useState(initial?.notes || "");
  const [method, setMethod] = useState(initial?.method || "card");

  const submit = () => {
    if (!amount || Number(amount) <= 0) return;
    onSave({ id: initial?.id, type, category: type === "income" ? (category === "Food" ? "Salary" : category) : category, amount: Number(amount), date, time, notes, method });
  };

  const availableCats = type === "income" ? [{ key: "Salary", icon: Wallet, color: "#34D399" }, ...CATS.filter((c) => ["Investment", "Other"].includes(c.key))] : CATS;

  return (
    <ModalShell dark={dark} title={initial ? t.edit : t.addExpense} onClose={onClose}>
      <div className="flex gap-2">
        {["expense", "income", "transfer"].map((ty) => (
          <GhostButton key={ty} dark={dark} active={type === ty} onClick={() => setType(ty)} className="flex-1 flex items-center justify-center gap-1.5">
            {ty === "expense" && <ArrowUpRight size={14} />}
            {ty === "income" && <ArrowDownRight size={14} />}
            {ty === "transfer" && <ArrowRightLeft size={14} />}
            {t[ty]}
          </GhostButton>
        ))}
      </div>

      <Field dark={dark} label={t.amount}>
        <input type="number" autoFocus value={amount} onChange={(e) => setAmount(e.target.value)} className={inputCls(dark) + " text-lg font-semibold"} placeholder="0" />
      </Field>

      {type !== "transfer" && (
        <Field dark={dark} label={t.category}>
          <div className="grid grid-cols-4 gap-2">
            {availableCats.map((c) => (
              <button
                key={c.key} onClick={() => setCategory(c.key)}
                className={`flex flex-col items-center gap-1 py-2.5 rounded-xl border transition-all ${category === c.key ? (dark ? "bg-white/15 border-white/30" : "bg-white border-slate-300") : dark ? "bg-white/5 border-white/10" : "bg-white/40 border-white/40"}`}
              >
                <c.icon size={16} style={{ color: c.color }} />
                <span className="text-[10px] truncate w-full text-center">{t.cats[c.key]}</span>
              </button>
            ))}
          </div>
        </Field>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Field dark={dark} label={t.date}><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls(dark)} /></Field>
        <Field dark={dark} label={t.time}><input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={inputCls(dark)} /></Field>
      </div>

      <Field dark={dark} label={t.paymentMethod}>
        <div className="flex gap-2">
          {["cash", "card", "bank"].map((m) => (
            <GhostButton key={m} dark={dark} active={method === m} onClick={() => setMethod(m)} className="flex-1">{t.walletMethods[m]}</GhostButton>
          ))}
        </div>
      </Field>

      <Field dark={dark} label={t.notes}>
        <input value={notes} onChange={(e) => setNotes(e.target.value)} className={inputCls(dark)} placeholder={t.notes} />
      </Field>

      <div className="flex gap-3 pt-2">
        <PrimaryButton onClick={submit} className="flex-1 flex items-center justify-center gap-2"><Check size={16} />{t.save}</PrimaryButton>
        <GhostButton dark={dark} onClick={onClose} className="flex-1">{t.cancel}</GhostButton>
      </div>
    </ModalShell>
  );
}
