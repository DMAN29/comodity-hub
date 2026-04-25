import { useState } from "react";
import {
  Plus,
  Search,
  Download,
  Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import MasterCrudPage from "../../components/shared/MasterCrudPage";
import sellersService from "../../services/sellers";

const columns = [
  {
    key: "sr",
    header: "S.No",
    render: (_row: any, index: number) => index + 1,
  },
  {
    key: "_id",
    header: "Code",
    render: (row: any) => row._id || "-",
  },
  {
    key: "name",
    header: "Seller Name",
  },
  {
    key: "phone",
    header: "Phone",
  },
  {
    key: "gst",
    header: "GSTIN",
  },
  {
    key: "pan",
    header: "PAN",
  },
  {
    key: "email",
    header: "Email",
  },
];

const formFields: {
  name: string;
  label: string;
  placeholder: string;
  type?: "text" | "number" | "textarea";
}[] = [
    {
      name: "name",
      label: "Name",
      placeholder: "Enter seller name",
    },
    {
      name: "address",
      label: "Address",
      placeholder: "Enter seller address",
      type: "textarea",
    },
    {
      name: "phone",
      label: "Phone",
      placeholder: "Enter phone",
    },
    {
      name: "gst",
      label: "GST",
      placeholder: "Enter GST",
    },
    {
      name: "pan",
      label: "PAN",
      placeholder: "Enter PAN",
    },
    {
      name: "email",
      label: "Email",
      placeholder: "Enter email",
    },
  ];

export default function SellersPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      {/* <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Sellers
          </h1>

          <p className="text-sm text-muted-foreground">
            Manage seller master data and ledger accounts
          </p>
        </div>
      </div> */}

      {/* Search + Actions */}
      {/* <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-sm">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />

          <Input
            placeholder="Search sellers..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div> */}

      {/* <Button variant="outline" size="sm">
        <Download size={14} className="mr-2" />
        Export
      </Button>

      <Button variant="outline" size="sm">
        <Upload size={14} className="mr-2" />
        Import
      </Button>
    </div> */}

      {/* Table + Add Button inside component */}
      <MasterCrudPage
        title="Sellers"
        service={sellersService}
        columns={columns}
        formFields={formFields}
        search={search}
        addButtonText="Add Seller"
      />

      <p className="text-xs text-muted-foreground">
        Seller master management panel
      </p>
    </div >
  );
}