import { useState } from "react";
import {
  Search,
  Download,
  Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import MasterCrudPage from "../../components/shared/MasterCrudPage";
import commoditiesService from "../../services/commodities";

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
    header: "Commodity Name",
  },
  {
    key: "hsn",
    header: "HSN",
  },
  {
    key: "gst",
    header: "GST %",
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
      label: "Commodity Name",
      placeholder: "Enter commodity name",
    },
    {
      name: "hsn",
      label: "HSN",
      placeholder: "Enter HSN code",
    },
    {
      name: "gst",
      label: "GST",
      placeholder: "Enter GST %",
      type: "number",
    },
  ];

export default function CommoditiesPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      {/* <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Commodities
          </h1>

          <p className="text-sm text-muted-foreground">
            Manage commodity master data and tax details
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
            placeholder="Search commodities..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Button variant="outline" size="sm">
          <Download size={14} className="mr-2" />
          Export
        </Button>

        <Button variant="outline" size="sm">
          <Upload size={14} className="mr-2" />
          Import
        </Button>
      </div> */}

      <MasterCrudPage
        title="Commodities"
        service={commoditiesService}
        columns={columns}
        formFields={formFields}
        search={search}
        addButtonText="Add Commodity"
      />

      <p className="text-xs text-muted-foreground">
        Commodity master management panel
      </p>
    </div>
  );
}