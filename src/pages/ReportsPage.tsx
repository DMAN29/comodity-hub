import { Button } from "@/components/ui/button";
import { FileText, Download } from "lucide-react";

const reports = [
  { category: "Orders", items: [
    { name: "Total Order Report", desc: "All orders with date range, status, commodity filters" },
    { name: "Order Report - Seller-wise", desc: "Orders grouped by seller" },
    { name: "Order Report - Buyer-wise", desc: "Orders grouped by buyer" },
  ]},
  { category: "Loading", items: [
    { name: "Loading Report - Seller-wise", desc: "Loading entries grouped by seller" },
    { name: "Loading Report - Buyer-wise", desc: "Loading entries grouped by buyer" },
    { name: "Outstanding Loading Report", desc: "Pending qty against orders" },
  ]},
  { category: "Payments", items: [
    { name: "Payment Report - Seller-wise", desc: "Payments to sellers" },
    { name: "Payment Report - Buyer-wise", desc: "Payments from buyers" },
    { name: "Outstanding Payment Report", desc: "Unpaid balances with aging" },
    { name: "On-account Adjustment Report", desc: "Advance payment adjustments" },
    { name: "Invoice-wise Payment Tracking", desc: "Payment status per invoice" },
  ]},
  { category: "Ledger & Summary", items: [
    { name: "Party-wise Ledger", desc: "Complete ledger for any party" },
    { name: "Contract-wise Ledger", desc: "Ledger for a specific order" },
    { name: "Buyer / Seller Summary", desc: "Summary of all transactions" },
  ]},
  { category: "Commission", items: [
    { name: "Commission Report - Seller-wise", desc: "Commission earned from sellers" },
    { name: "Commission Report - Buyer-wise", desc: "Commission earned from buyers" },
  ]},
];

export default function ReportsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title font-display">Reports</h1>
          <p className="page-description">Generate and export business intelligence reports</p>
        </div>
      </div>

      <div className="space-y-6">
        {reports.map((group) => (
          <div key={group.category}>
            <h3 className="text-sm font-semibold text-foreground mb-3">{group.category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {group.items.map((report) => (
                <div key={report.name} className="bg-card rounded-xl border border-border p-4 hover:shadow-md transition-shadow group">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                      <FileText size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{report.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{report.desc}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button variant="outline" size="sm" className="text-xs h-7"><Download size={12} /> Excel</Button>
                    <Button variant="outline" size="sm" className="text-xs h-7"><Download size={12} /> PDF</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
