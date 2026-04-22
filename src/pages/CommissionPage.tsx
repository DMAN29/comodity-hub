import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { StatCard } from "@/components/ui/stat-card";
import { Receipt, IndianRupee, AlertTriangle } from "lucide-react";

const commissionData = [
  { id: "SBI/26-27/78A", orderNo: "ORD/26-27/0156", type: "Seller", party: "Agro Traders Pvt Ltd", rate: "0.50%", amount: "₹6,250", status: "pending" as const },
  { id: "SBI/26-27/78B", orderNo: "ORD/26-27/0156", type: "Buyer", party: "Fresh Foods Corp", rate: "0.50%", amount: "₹6,250", status: "pending" as const },
  { id: "SBI/26-27/77A", orderNo: "ORD/26-27/0155", type: "Seller", party: "Green Harvest Ltd", rate: "0.75%", amount: "₹15,750", status: "confirmed" as const },
  { id: "SBI/26-27/77B", orderNo: "ORD/26-27/0155", type: "Buyer", party: "Metro Wholesale Ltd", rate: "0.50%", amount: "₹10,500", status: "confirmed" as const },
  { id: "SBI/26-27/76A", orderNo: "ORD/26-27/0153", type: "Seller", party: "Pulse Exports", rate: "1.00%", amount: "₹16,000", status: "completed" as const },
  { id: "SBI/26-27/76B", orderNo: "ORD/26-27/0153", type: "Buyer", party: "Daal King Foods", rate: "0.75%", amount: "₹12,000", status: "completed" as const },
];

const columns = [
  { key: "id", header: "Invoice No", className: "font-medium text-primary font-mono" },
  { key: "orderNo", header: "Order No", className: "text-primary" },
  { key: "type", header: "Type", render: (row: any) => (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${row.type === "Buyer" ? "bg-info/10 text-info" : "bg-success/10 text-success"}`}>
      {row.type}
    </span>
  )},
  { key: "party", header: "Party" },
  { key: "rate", header: "Rate", className: "text-right" },
  { key: "amount", header: "Amount", className: "text-right font-medium" },
  { key: "status", header: "Status", render: (row: any) => <StatusBadge status={row.status} /> },
];

export default function CommissionPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title font-display">Commission</h1>
          <p className="page-description">Auto-generated commission bills for sellers and buyers</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Commission" value="₹18.5 L" change="156 invoices" changeType="neutral" icon={<Receipt size={20} />} />
        <StatCard title="Collected" value="₹14.2 L" change="76.8% collected" changeType="positive" icon={<IndianRupee size={20} />} />
        <StatCard title="Outstanding" value="₹4.3 L" change="28 invoices" changeType="negative" icon={<AlertTriangle size={20} />} />
      </div>

      <DataTable columns={columns} data={commissionData} />
    </div>
  );
}
