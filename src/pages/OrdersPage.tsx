import { useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Search, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const ordersData = [
  { id: "ORD/26-27/0156", date: "2026-04-09", seller: "Agro Traders Pvt Ltd", sellerCode: "SEL-0001", buyer: "Fresh Foods Corp", buyerCode: "BUY-0001", item: "Wheat", itemCode: "ITM-001", qty: "500", rate: "2,500", amount: "₹12,50,000", place: "Mumbai", status: "confirmed" as const },
  { id: "ORD/26-27/0155", date: "2026-04-08", seller: "Green Harvest Ltd", sellerCode: "SEL-0002", buyer: "Metro Wholesale", buyerCode: "BUY-0002", item: "Rice (Basmati)", itemCode: "ITM-002", qty: "300", rate: "7,000", amount: "₹21,00,000", place: "Ahmedabad", status: "partial" as const },
  { id: "ORD/26-27/0154", date: "2026-04-07", seller: "Sugar Mill Co", sellerCode: "SEL-0003", buyer: "Retail Chain India", buyerCode: "BUY-0003", item: "Sugar", itemCode: "ITM-003", qty: "1000", rate: "3,500", amount: "₹35,00,000", place: "Lucknow", status: "pending" as const },
  { id: "ORD/26-27/0153", date: "2026-04-06", seller: "Pulse Exports", sellerCode: "SEL-0004", buyer: "Daal King Foods", buyerCode: "BUY-0004", item: "Toor Daal", itemCode: "ITM-004", qty: "200", rate: "8,000", amount: "₹16,00,000", place: "Indore", status: "completed" as const },
  { id: "ORD/26-27/0152", date: "2026-04-05", seller: "Agro Traders Pvt Ltd", sellerCode: "SEL-0001", buyer: "Fresh Foods Corp", buyerCode: "BUY-0001", item: "Maize", itemCode: "ITM-005", qty: "400", rate: "2,000", amount: "₹8,00,000", place: "Mumbai", status: "draft" as const },
];

const columns = [
  { key: "id", header: "Order No", className: "font-medium text-primary whitespace-nowrap" },
  { key: "date", header: "Date" },
  { key: "seller", header: "Seller" },
  { key: "buyer", header: "Buyer" },
  { key: "item", header: "Commodity" },
  { key: "qty", header: "Qty (Qtl)", className: "text-right" },
  { key: "rate", header: "Rate", className: "text-right" },
  { key: "amount", header: "Amount", className: "text-right font-medium" },
  { key: "status", header: "Status", render: (row: any) => <StatusBadge status={row.status} /> },
];

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const filtered = ordersData.filter(o =>
    o.id.toLowerCase().includes(search.toLowerCase()) || o.seller.toLowerCase().includes(search.toLowerCase()) || o.buyer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title font-display">Orders</h1>
          <p className="page-description">Manage trade orders between sellers and buyers</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button><Plus size={16} /> New Order</Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display">Create New Order</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <Label>Order No</Label>
                <Input value="ORD/26-27/0157" disabled className="bg-muted" />
              </div>
              <div>
                <Label>Date</Label>
                <Input type="date" defaultValue="2026-04-10" />
              </div>
              <div>
                <Label>Seller</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select seller" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sel1">Agro Traders Pvt Ltd</SelectItem>
                    <SelectItem value="sel2">Green Harvest Ltd</SelectItem>
                    <SelectItem value="sel3">Sugar Mill Co</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Buyer</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select buyer" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="buy1">Fresh Foods Corp</SelectItem>
                    <SelectItem value="buy2">Metro Wholesale Ltd</SelectItem>
                    <SelectItem value="buy3">Retail Chain India</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Commodity</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select commodity" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="wheat">Wheat</SelectItem>
                    <SelectItem value="rice">Rice (Basmati)</SelectItem>
                    <SelectItem value="sugar">Sugar</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Place</Label>
                <Input placeholder="Delivery location" />
              </div>
              <div>
                <Label>Quantity (Qtl)</Label>
                <Input type="number" placeholder="0" />
              </div>
              <div>
                <Label>Rate (₹/Qtl)</Label>
                <Input type="number" placeholder="0" />
              </div>
              <div>
                <Label>Amount</Label>
                <Input value="₹0.00" disabled className="bg-muted font-medium" />
              </div>
              <div>
                <Label>CD (%)</Label>
                <Input type="number" placeholder="0" />
              </div>
              <div>
                <Label>Dana</Label>
                <Input placeholder="Quality parameter" />
              </div>
              <div>
                <Label>Packing</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select packing" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bags50">Bags (50kg)</SelectItem>
                    <SelectItem value="bags25">Bags (25kg)</SelectItem>
                    <SelectItem value="loose">Loose</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Payment Terms</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select terms" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="advance">Advance</SelectItem>
                    <SelectItem value="net15">Net 15</SelectItem>
                    <SelectItem value="net30">Net 30</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Seller Brokerage (%)</Label>
                <Input type="number" placeholder="0" />
              </div>
              <div>
                <Label>Buyer Brokerage (%)</Label>
                <Input type="number" placeholder="0" />
              </div>
              <div className="col-span-2">
                <Label>Remarks</Label>
                <Textarea placeholder="Additional notes..." />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button variant="secondary">Save as Draft</Button>
              <Button>Create Order</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search orders..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select>
          <SelectTrigger className="w-40"><SelectValue placeholder="All Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="partial">Partial</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable columns={columns} data={filtered} />
      <p className="text-xs text-muted-foreground">Showing {filtered.length} orders</p>
    </div>
  );
}
