// src/pages/DispatchPage.tsx

import { useState } from "react";
import {
    Search,
    Download,
    Upload,
    Truck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import dispatchService from "@/services/dispatch";
import DispatchInputPage from "@/components/shared/DispatchInputPage";
export default function DispatchPage() {
    const [search, setSearch] = useState("");

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Dispatches
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Manage all shipment dispatch vouchers
                    </p>
                </div>

                <div className="hidden md:flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Truck className="h-6 w-6 text-primary" />
                </div>
            </div>

            {/* Search + Actions */}
            <div className="flex flex-wrap items-center gap-3">
                <div className="relative w-full max-w-sm">
                    <Search
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />

                    <Input
                        placeholder="Search dispatch..."
                        className="pl-9"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />
                </div>

                <Button
                    variant="outline"
                    size="sm"
                >
                    <Download
                        size={14}
                        className="mr-2"
                    />
                    Export
                </Button>

                <Button
                    variant="outline"
                    size="sm"
                >
                    <Upload
                        size={14}
                        className="mr-2"
                    />
                    Import
                </Button>
            </div>

            {/* Dispatch Table */}
            <DispatchInputPage
                title="Dispatches"
                service={dispatchService}
                search={search}
                addButtonText="Create Dispatch"
            />

            <p className="text-xs text-muted-foreground">
                Dispatch voucher management panel
            </p>
        </div>
    );
}