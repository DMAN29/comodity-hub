import { useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const loadingData = [
  { id: "LD-0089", date: "2026-04-09", orderNo: "ORD/26-27/0156", seller: "Agro Traders", buyer: "Fresh Foods", item: "Wheat", bags: "100", qty: "250", rate: "2,500", amount: "₹6,25,000", freight: "₹15,000", gst: "₹1,15,200", total: "₹7,55,200", truck: "MH-12-AB-1234", status: "confirmed" as const },
  { id: "LD-0088", date: "2026-04-08", orderNo: "ORD/26-27/0155", seller: "Green Harvest", buyer: "Metro Wholesale", item: "Rice", bags: "80", qty: "200", rate: "7,000", amount: "₹14,00,000", freight: "₹20,000", gst: "₹2,52,360", total: "₹16,72,360", truck: "GJ-05-CD-5678", status: "confirmed" as const },
  { id: "LD-0087", date: "2026-04-07", orderNo: "ORD/26-27/0154", seller: "Sugar Mill Co", buyer: "Retail Chain", item: "Sugar", bags: "200", qty: "500", rate: "3,500", amount: "₹17,50,000", freight: "₹25,000", gst: "₹3,15,900", total: "₹20,90,900", truck: "UP-32-EF-9012", status: "pending" as const },
];

const columns = [
  { key: "id", header: "Loading No", className: "font-medium text-primary" },
  { key: "date", header: "Date" },
  { key: "orderNo", header: "Order No", className: "text-primary" },
  { key: "seller", header: "Seller" },
  { key: "buyer", header: "Buyer" },
  { key: "item", header: "Item" },
  { key: "qty", header: "Qty (Qtl)", className: "text-right" },
  { key: "total", header: "Total", className: "text-right font-medium" },
  { key: "truck", header: "Truck", className: "font-mono text-xs" },
  { key: "status", header: "Status", render: (row: any) => <StatusBadge status={row.status} /> },
];

export default function LoadingPage() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title font-display">Loading Entry</h1>
          <p className="page-description">Track dispatch and loading against confirmed orders</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button><Plus size={16} /> New Loading</Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display">Create Loading Entry</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <Label>Buyer</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select buyer" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="buy1">Fresh Foods Corp</SelectItem>
                    <SelectItem value="buy2">Metro Wholesale</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Order</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select order" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ord1">ORD/26-27/0156 - Wheat</SelectItem>
                    <SelectItem value="ord2">ORD/26-27/0155 - Rice</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Date</Label><Input type="date" defaultValue="2026-04-10" /></div>
              <div><Label>Bags</Label><Input type="number" placeholder="0" /></div>
              <div><Label>Quantity (Qtl)</Label><Input type="number" placeholder="0" /></div>
              <div><Label>Rate (₹/Qtl)</Label><Input value="2,500" disabled className="bg-muted" /></div>
              <div><Label>Amount</Label><Input value="₹0.00" disabled className="bg-muted font-medium" /></div>
              <div><Label>Freight (₹)</Label><Input type="number" placeholder="0" /></div>
              <div><Label>Bill No</Label><Input placeholder="Challan / Bill number" /></div>
              <div><Label>Truck Details</Label><Input placeholder="Vehicle number" /></div>
              <div><Label>Other Charges</Label><Input type="number" placeholder="0" /></div>
              <div><Label>Place</Label><Input placeholder="Loading point" /></div>
              <div><Label>GST %</Label>
                <Select><SelectTrigger><SelectValue placeholder="GST rate" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5%</SelectItem>
                    <SelectItem value="12">12%</SelectItem>
                    <SelectItem value="18">18%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>GST Amount</Label><Input value="₹0.00" disabled className="bg-muted" /></div>
              <div className="col-span-2 p-4 bg-muted rounded-lg">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Amount</span>
                  <span className="font-bold text-lg text-foreground">₹0.00</span>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button>Create Loading Entry</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <DataTable columns={columns} data={loadingData} />
    </div>
  );
}
