import { useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";

const data = [
  { code: "ITM-001", name: "Wheat", hsn: "1001", type: "Food Grain", packing: "Bags (50kg)" },
  { code: "ITM-002", name: "Rice (Basmati)", hsn: "1006", type: "Food Grain", packing: "Bags (25kg)" },
  { code: "ITM-003", name: "Sugar", hsn: "1701", type: "Sweetener", packing: "Bags (50kg)" },
  { code: "ITM-004", name: "Toor Daal", hsn: "0713", type: "Pulse", packing: "Bags (50kg)" },
  { code: "ITM-005", name: "Maize", hsn: "1005", type: "Food Grain", packing: "Loose" },
  { code: "ITM-006", name: "Soybean", hsn: "1201", type: "Oilseed", packing: "Bags (50kg)" },
];

const columns = [
  { key: "code", header: "Item Code", className: "font-medium text-primary" },
  { key: "name", header: "Commodity Name", className: "font-medium" },
  { key: "hsn", header: "HSN Code", className: "font-mono text-xs" },
  { key: "type", header: "Type" },
  { key: "packing", header: "Packing" },
];

export default function CommoditiesPage() {
  const [search, setSearch] = useState("");
  const filtered = data.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title font-display">Commodities</h1>
          <p className="page-description">Manage commodity and item master data</p>
        </div>
        <Button><Plus size={16} /> Add Commodity</Button>
      </div>
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search commodities..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <DataTable columns={columns} data={filtered} />
    </div>
  );
}
