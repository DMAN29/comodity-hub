// src/pages/masters/AdminsPage.tsx

import { useState } from "react";
import { Search, Download, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import MasterCrudPage from "../../components/shared/MasterCrudPage";
import adminsService from "../../services/team";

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
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
    { key: "phone", header: "Phone" },
    { key: "address", header: "Address" },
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
            placeholder: "Enter admin name",
        },
        {
            name: "email",
            label: "Email",
            placeholder: "Enter email",
        },
        {
            name: "phone",
            label: "Phone",
            placeholder: "Enter phone",
        },
        {
            name: "password",
            label: "Password",
            placeholder: "Enter password",
        },
        {
            name: "address",
            label: "Address",
            placeholder: "Enter address",
            type: "textarea",
        },
    ];

export default function AdminsPage() {
    const [search, setSearch] = useState("");

    return (
        <div className="space-y-6 animate-fade-in">
            {/* <div>
                <h1 className="text-3xl font-bold tracking-tight">Admins</h1>
                <p className="text-sm text-muted-foreground">
                    Create admins and assign work
                </p>
            </div> */}

            {/* <div className="flex gap-3 flex-wrap">
                <div className="relative w-full max-w-sm">
                    <Search
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                        placeholder="Search admins..."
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
                title="Admins"
                service={adminsService}
                columns={columns}
                formFields={formFields}
                search={search}
                addButtonText="Add Admin"
            />
        </div>
    );
}