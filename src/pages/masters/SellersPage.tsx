import { useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Download, Upload } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";

const sellersData = [
  { code: "SEL-0001", name: "Agro Traders Pvt Ltd", contact: "Rajesh Kumar", phone: "9876543210", gst: "27AABCA1234B1Z5", city: "Mumbai", status: "confirmed" as const },
  { code: "SEL-0002", name: "Green Harvest Ltd", contact: "Suresh Patel", phone: "9876543211", gst: "24BBHPG5678C2Z3", city: "Ahmedabad", status: "confirmed" as const },
  { code: "SEL-0003", name: "Sugar Mill Co", contact: "Vikram Singh", phone: "9876543212", gst: "09CCDSM9012D3Z1", city: "Lucknow", status: "confirmed" as const },
  { code: "SEL-0004", name: "Pulse Exports Intl", contact: "Anand Sharma", phone: "9876543213", gst: "23DDEPS3456E4Z9", city: "Indore", status: "confirmed" as const },
  { code: "SEL-0005", name: "Grain Valley Corp", contact: "Manoj Gupta", phone: "9876543214", gst: "06EEGVC7890F5Z7", city: "Jaipur", status: "pending" as const },
];

const columns = [
  { key: "code", header: "Code", className: "font-medium text-primary" },
  { key: "name", header: "Company Name", className: "font-medium" },
  { key: "contact", header: "Contact Person" },
  { key: "phone", header: "Phone" },
  { key: "gst", header: "GSTIN", className: "font-mono text-xs" },
  { key: "city", header: "City" },
  { key: "status", header: "Status", render: (row: any) => <StatusBadge status={row.status} /> },
];

export default function SellersPage() {
  const [search, setSearch] = useState("");
  const filtered = sellersData.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) || s.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title font-display">Sellers</h1>
          <p className="page-description">Manage seller master data and ledger accounts</p>
        </div>
        <Button><Plus size={16} /> Add Seller</Button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search sellers..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button variant="outline" size="sm"><Download size={14} /> Export</Button>
        <Button variant="outline" size="sm"><Upload size={14} /> Import</Button>
      </div>

      <DataTable columns={columns} data={filtered} />

      <p className="text-xs text-muted-foreground">Showing {filtered.length} of {sellersData.length} sellers</p>
    </div>
  );
}
