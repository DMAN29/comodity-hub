import { useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Download, Upload } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";

const buyersData = [
  { code: "BUY-0001", name: "Fresh Foods Corp", contact: "Amit Verma", phone: "9988776655", gst: "27AAFFC1111A1Z5", city: "Pune", status: "confirmed" as const },
  { code: "BUY-0002", name: "Metro Wholesale Ltd", contact: "Priya Desai", phone: "9988776656", gst: "24BBMWL2222B2Z3", city: "Surat", status: "confirmed" as const },
  { code: "BUY-0003", name: "Retail Chain India", contact: "Karan Mehta", phone: "9988776657", gst: "09CCRCI3333C3Z1", city: "Delhi", status: "confirmed" as const },
  { code: "BUY-0004", name: "Daal King Foods", contact: "Rohit Jain", phone: "9988776658", gst: "23DDDKF4444D4Z9", city: "Bhopal", status: "confirmed" as const },
  { code: "BUY-0005", name: "South Spice Traders", contact: "Ramesh Iyer", phone: "9988776659", gst: "32EESST5555E5Z7", city: "Chennai", status: "pending" as const },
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

export default function BuyersPage() {
  const [search, setSearch] = useState("");
  const filtered = buyersData.filter(b =>
    b.name.toLowerCase().includes(search.toLowerCase()) || b.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title font-display">Buyers</h1>
          <p className="page-description">Manage buyer master data and ledger accounts</p>
        </div>
        <Button><Plus size={16} /> Add Buyer</Button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search buyers..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button variant="outline" size="sm"><Download size={14} /> Export</Button>
        <Button variant="outline" size="sm"><Upload size={14} /> Import</Button>
      </div>

      <DataTable columns={columns} data={filtered} />
      <p className="text-xs text-muted-foreground">Showing {filtered.length} of {buyersData.length} buyers</p>
    </div>
  );
}
