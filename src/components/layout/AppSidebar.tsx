import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Package, Users, ShoppingCart, Truck, CreditCard,
  Receipt, BarChart3, Shield, Settings, ChevronDown, ChevronRight,
  Building2, UserCheck, Boxes, UserCog, Menu, X
} from "lucide-react";

interface NavItem {
  label: string;
  path?: string;
  icon: React.ReactNode;
  children?: { label: string; path: string }[];
}

const navItems: NavItem[] = [
  { label: "Dashboard", path: "/", icon: <LayoutDashboard size={18} /> },
  {
    label: "Masters", icon: <Package size={18} />,
    children: [
      { label: "Team", path: "/masters/team" },
      { label: "Sellers", path: "/masters/sellers" },
      { label: "Buyers", path: "/masters/buyers" },
      { label: "Commodities", path: "/masters/commodities" },
      { label: "Co Brokers", path: "/masters/co-brokers" },
    ],
  },
  { label: "Orders", path: "/orders", icon: <ShoppingCart size={18} /> },
  // { label: "Loading Entry", path: "/loading", icon: <Truck size={18} /> },
  // { label: "Payments", path: "/payments", icon: <CreditCard size={18} /> },
  // { label: "Commission", path: "/commission", icon: <Receipt size={18} /> },
  { label: "Reports", path: "/reports", icon: <BarChart3 size={18} /> },
];

const bottomItems: NavItem[] = [
  // { label: "User Management", path: "/users", icon: <UserCog size={18} /> },
  { label: "Settings", path: "/settings", icon: <Settings size={18} /> },
];

export function AppSidebar() {
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState<string[]>(["Masters"]);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSection = (label: string) => {
    setExpandedSections((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]
    );
  };

  const isActive = (path: string) => location.pathname === path;
  const isSectionActive = (item: NavItem) =>
    item.children?.some((c) => location.pathname.startsWith(c.path));

  const renderNavItem = (item: NavItem) => {
    if (item.children) {
      const expanded = expandedSections.includes(item.label);
      const sectionActive = isSectionActive(item);
      return (
        <div key={item.label}>
          <button
            onClick={() => toggleSection(item.label)}
            className={`sidebar-link w-full ${sectionActive ? "text-[hsl(var(--primary-foreground))]" : "sidebar-link-inactive"}`}
          >
            {item.icon}
            <span className="flex-1 text-left">{item.label}</span>
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
          {expanded && (
            <div className="ml-6 mt-0.5 space-y-0.5 border-l border-[hsl(var(--sidebar-border))] pl-3">
              {item.children.map((child) => (
                <NavLink
                  key={child.path}
                  to={child.path}
                  onClick={() => setMobileOpen(false)}
                  className={`sidebar-link text-[13px] ${isActive(child.path) ? "sidebar-link-active" : "sidebar-link-inactive"
                    }`}
                >
                  {child.label}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <NavLink
        key={item.path}
        to={item.path!}
        onClick={() => setMobileOpen(false)}
        className={`sidebar-link ${isActive(item.path!) ? "sidebar-link-active" : "sidebar-link-inactive"}`}
      >
        {item.icon}
        <span>{item.label}</span>
      </NavLink>
    );
  };

  const sidebarContent = (
    <>
      <div className="p-4 pb-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <Building2 size={18} className="text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-sm font-bold text-[hsl(var(--primary-foreground))]">
              Next Hikes
            </h1>
            <p className="text-[10px] text-[hsl(var(--sidebar-muted))]">Commodity Management</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        <div className="sidebar-section-title mt-2">Main</div>
        {navItems.map(renderNavItem)}
        <div className="sidebar-section-title mt-5">System</div>
        {bottomItems.map(renderNavItem)}
      </nav>

      <div className="p-3 mx-3 mb-3 rounded-lg bg-[hsl(var(--sidebar-hover))]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <UserCheck size={14} className="text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-[hsl(var(--primary-foreground))] truncate">Super Admin</p>
            <p className="text-[10px] text-[hsl(var(--sidebar-muted))]">admin@tradeflow.in</p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-3 left-3 z-50 p-2 rounded-lg bg-card border border-border shadow-sm"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-foreground/30" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-[260px] bg-[hsl(var(--sidebar-bg))] flex flex-col border-r border-[hsl(var(--sidebar-border))] transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
