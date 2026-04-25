import { StatCard } from "@/components/ui/stat-card";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  ShoppingCart, Truck, CreditCard, Receipt, TrendingUp, Users,
  IndianRupee, AlertTriangle
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const barData = [
  { month: "Jan", orders: 42, loading: 38 },
  { month: "Feb", orders: 56, loading: 48 },
  { month: "Mar", orders: 61, loading: 55 },
  { month: "Apr", orders: 48, loading: 44 },
  { month: "May", orders: 72, loading: 65 },
  { month: "Jun", orders: 64, loading: 58 },
];

const pieData = [
  { name: "Wheat", value: 35, color: "hsl(220, 70%, 45%)" },
  { name: "Rice", value: 28, color: "hsl(152, 60%, 40%)" },
  { name: "Sugar", value: 20, color: "hsl(36, 90%, 55%)" },
  { name: "Pulses", value: 12, color: "hsl(280, 60%, 55%)" },
  { name: "Others", value: 5, color: "hsl(220, 15%, 70%)" },
];

const recentOrders = [
  { id: "ORD/26-27/0156", date: "2026-04-09", seller: "Agro Traders Pvt Ltd", buyer: "Fresh Foods Corp", item: "Wheat", qty: "500 Qtl", amount: "₹12,50,000", status: "confirmed" as const },
  { id: "ORD/26-27/0155", date: "2026-04-08", seller: "Green Harvest Ltd", buyer: "Metro Wholesale", item: "Rice (Basmati)", qty: "300 Qtl", amount: "₹21,00,000", status: "partial" as const },
  { id: "ORD/26-27/0154", date: "2026-04-07", seller: "Sugar Mill Co", buyer: "Retail Chain India", item: "Sugar", qty: "1000 Qtl", amount: "₹35,00,000", status: "pending" as const },
  { id: "ORD/26-27/0153", date: "2026-04-06", seller: "Pulse Exports", buyer: "Daal King Foods", item: "Toor Daal", qty: "200 Qtl", amount: "₹16,00,000", status: "completed" as const },
  { id: "ORD/26-27/0152", date: "2026-04-05", seller: "Agro Traders Pvt Ltd", buyer: "Fresh Foods Corp", item: "Maize", qty: "400 Qtl", amount: "₹8,00,000", status: "draft" as const },
];

const recentActivity = [
  { time: "10 min ago", action: "Payment received", detail: "₹5,00,000 from Fresh Foods Corp via RTGS", icon: <CreditCard size={14} /> },
  { time: "1 hr ago", action: "Loading entry created", detail: "250 Qtl Wheat loaded - Truck MH-12-AB-1234", icon: <Truck size={14} /> },
  { time: "2 hrs ago", action: "New order created", detail: "ORD/26-27/0156 - Wheat 500 Qtl", icon: <ShoppingCart size={14} /> },
  { time: "3 hrs ago", action: "Commission bill generated", detail: "SBI/26-27/78A & SBI/26-27/78B", icon: <Receipt size={14} /> },
  { time: "5 hrs ago", action: "Payment sent", detail: "₹12,00,000 to Agro Traders via NEFT", icon: <CreditCard size={14} /> },
];

const orderColumns = [
  { key: "id", header: "Order No" },
  { key: "date", header: "Date" },
  { key: "seller", header: "Seller" },
  { key: "buyer", header: "Buyer" },
  { key: "item", header: "Commodity" },
  { key: "qty", header: "Quantity" },
  { key: "amount", header: "Amount", className: "text-right font-medium" },
  { key: "status", header: "Status", render: (row: any) => <StatusBadge status={row.status} /> },
];

export default function DashboardPage() {
  return (
    <></>
    // <div className="space-y-6 animate-fade-in">
    //   <div className="page-header">
    //     <div>
    //       <h1 className="page-title font-display">Dashboard</h1>
    //       <p className="page-description">Welcome back! Here&apos;s your trading overview for today.</p>
    //     </div>
    //     <div className="text-right">
    //       <p className="text-sm font-medium text-foreground">FY 2026-27</p>
    //       <p className="text-xs text-muted-foreground">April 2026</p>
    //     </div>
    //   </div>

    //   {/* Stat Cards */}
    //   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    //     <StatCard title="Total Orders" value="1,247" change="+12% from last month" changeType="positive" icon={<ShoppingCart size={20} />} />
    //     <StatCard title="Total Loading" value="8,450 Qtl" change="+8% from last month" changeType="positive" icon={<Truck size={20} />} />
    //     <StatCard title="Outstanding" value="₹2.4 Cr" change="23 parties" changeType="neutral" icon={<AlertTriangle size={20} />} />
    //     <StatCard title="Commission Earned" value="₹18.5 L" change="+15% from last month" changeType="positive" icon={<Receipt size={20} />} />
    //   </div>

    //   {/* Second row */}
    //   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    //     <StatCard title="Payments Received" value="₹5.6 Cr" change="+22% from last month" changeType="positive" icon={<IndianRupee size={20} />} />
    //     <StatCard title="Pending Loading" value="3,200 Qtl" change="42 orders" changeType="neutral" icon={<Truck size={20} />} />
    //     <StatCard title="Active Sellers" value="86" change="+4 this month" changeType="positive" icon={<Users size={20} />} />
    //     <StatCard title="Active Buyers" value="124" change="+7 this month" changeType="positive" icon={<TrendingUp size={20} />} />
    //   </div>

    //   {/* Charts */}
    //   <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
    //     <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5 shadow-sm">
    //       <h3 className="text-sm font-semibold text-foreground mb-4">Orders & Loading Trend</h3>
    //       <ResponsiveContainer width="100%" height={260}>
    //         <BarChart data={barData}>
    //           <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" />
    //           <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(220, 10%, 50%)" }} />
    //           <YAxis tick={{ fontSize: 12, fill: "hsl(220, 10%, 50%)" }} />
    //           <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(220, 15%, 90%)", fontSize: 12 }} />
    //           <Bar dataKey="orders" fill="hsl(220, 70%, 45%)" radius={[4, 4, 0, 0]} name="Orders" />
    //           <Bar dataKey="loading" fill="hsl(152, 60%, 40%)" radius={[4, 4, 0, 0]} name="Loading" />
    //         </BarChart>
    //       </ResponsiveContainer>
    //     </div>

    //     <div className="bg-card rounded-xl border border-border p-5 shadow-sm">
    //       <h3 className="text-sm font-semibold text-foreground mb-4">Commodity Distribution</h3>
    //       <ResponsiveContainer width="100%" height={200}>
    //         <PieChart>
    //           <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
    //             {pieData.map((entry, i) => (
    //               <Cell key={i} fill={entry.color} />
    //             ))}
    //           </Pie>
    //           <Tooltip formatter={(v: any) => `${v}%`} contentStyle={{ borderRadius: 8, border: "1px solid hsl(220, 15%, 90%)", fontSize: 12 }} />
    //         </PieChart>
    //       </ResponsiveContainer>
    //       <div className="flex flex-wrap gap-3 mt-2 justify-center">
    //         {pieData.map((item) => (
    //           <div key={item.name} className="flex items-center gap-1.5">
    //             <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
    //             <span className="text-[11px] text-muted-foreground">{item.name}</span>
    //           </div>
    //         ))}
    //       </div>
    //     </div>
    //   </div>

    //   {/* Recent Orders & Activity */}
    //   <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
    //     <div className="lg:col-span-2">
    //       <div className="flex items-center justify-between mb-3">
    //         <h3 className="text-sm font-semibold text-foreground">Recent Orders</h3>
    //         <a href="/orders" className="text-xs font-medium text-primary hover:underline">View all</a>
    //       </div>
    //       <DataTable columns={orderColumns} data={recentOrders} />
    //     </div>

    //     <div>
    //       <h3 className="text-sm font-semibold text-foreground mb-3">Recent Activity</h3>
    //       <div className="bg-card rounded-xl border border-border shadow-sm divide-y divide-border">
    //         {recentActivity.map((activity, i) => (
    //           <div key={i} className="p-3.5 flex gap-3 items-start">
    //             <div className="p-1.5 rounded-lg bg-primary/10 text-primary mt-0.5 shrink-0">
    //               {activity.icon}
    //             </div>
    //             <div className="flex-1 min-w-0">
    //               <p className="text-sm font-medium text-foreground">{activity.action}</p>
    //               <p className="text-xs text-muted-foreground mt-0.5 truncate">{activity.detail}</p>
    //               <p className="text-[10px] text-muted-foreground/70 mt-1">{activity.time}</p>
    //             </div>
    //           </div>
    //         ))}
    //       </div>
    //     </div>
    //   </div>
    // </div>
  );
}
