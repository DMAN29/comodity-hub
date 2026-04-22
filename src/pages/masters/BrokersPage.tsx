import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const data = [
  { code: "BRK-001", name: "Sharma & Associates", contact: "9123456789", type: "Broker" },
  { code: "BRK-002", name: "Patel Brokerage", contact: "9123456790", type: "Broker" },
  { code: "SBR-001", name: "Deepak Traders", contact: "9123456791", type: "Sub-Broker" },
];

const columns = [
  { key: "code", header: "Code", className: "font-medium text-primary" },
  { key: "name", header: "Name", className: "font-medium" },
  { key: "contact", header: "Contact" },
  { key: "type", header: "Type" },
];

export default function BrokersPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title font-display">Brokers</h1>
          <p className="page-description">Manage broker and sub-broker records</p>
        </div>
        <Button><Plus size={16} /> Add Broker</Button>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
