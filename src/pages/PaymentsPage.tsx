import { useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const paymentsData = [
  { id: "PAY-0234", date: "2026-04-09", party: "Fresh Foods Corp", type: "Buyer", amount: "₹5,00,000", mode: "RTGS", ref: "UTR123456789", narration: "Against ORD/26-27/0156" },
  { id: "PAY-0233", date: "2026-04-08", party: "Agro Traders Pvt Ltd", type: "Seller", amount: "₹12,00,000", mode: "NEFT", ref: "UTR987654321", narration: "Against ORD/26-27/0153" },
  { id: "PAY-0232", date: "2026-04-07", party: "Metro Wholesale Ltd", type: "Buyer", amount: "₹8,50,000", mode: "Cheque", ref: "CHQ-445566", narration: "On-account payment" },
  { id: "PAY-0231", date: "2026-04-06", party: "Green Harvest Ltd", type: "Seller", amount: "₹15,00,000", mode: "RTGS", ref: "UTR112233445", narration: "Full settlement" },
];

const columns = [
  { key: "id", header: "Payment No", className: "font-medium text-primary" },
  { key: "date", header: "Date" },
  { key: "party", header: "Party Name", className: "font-medium" },
  { key: "type", header: "Type", render: (row: any) => (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${row.type === "Buyer" ? "bg-info/10 text-info" : "bg-success/10 text-success"}`}>
      {row.type}
    </span>
  )},
  { key: "amount", header: "Amount", className: "text-right font-medium" },
  { key: "mode", header: "Mode" },
  { key: "ref", header: "Reference", className: "font-mono text-xs" },
  { key: "narration", header: "Narration" },
];

export default function PaymentsPage() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title font-display">Payments</h1>
          <p className="page-description">Record and track payments from buyers and to sellers</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button><Plus size={16} /> New Payment</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-display">Record Payment</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 mt-4">
              <div><Label>Party Type</Label>
                <Select><SelectTrigger><SelectValue placeholder="Seller / Buyer" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="seller">Seller</SelectItem>
                    <SelectItem value="buyer">Buyer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Party Name</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select party" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="p1">Fresh Foods Corp</SelectItem>
                    <SelectItem value="p2">Agro Traders Pvt Ltd</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Date</Label><Input type="date" defaultValue="2026-04-10" /></div>
              <div><Label>Amount (₹)</Label><Input type="number" placeholder="0" /></div>
              <div><Label>Payment Mode</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select mode" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="cheque">Cheque</SelectItem>
                    <SelectItem value="neft">NEFT</SelectItem>
                    <SelectItem value="rtgs">RTGS</SelectItem>
                    <SelectItem value="upi">UPI</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Reference No</Label><Input placeholder="UTR / Cheque No" /></div>
              <div><Label>Narration</Label><Textarea placeholder="Payment description..." /></div>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button>Record Payment</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <DataTable columns={columns} data={paymentsData} />
    </div>
  );
}
