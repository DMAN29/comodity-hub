// src/components/shared/MasterCrudPage.tsx

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

type RowData = {
    _id: string;
    [key: string]: any;
};

type Column = {
    key?: string;
    header: string;
    className?: string;
    render?: (row: RowData, index: number) => React.ReactNode;
};

type Field = {
    name: string;
    label: string;
    placeholder?: string;
    type?: "text" | "number" | "textarea";
};

type Props = {
    title: string;
    service: any;
    columns: Column[];
    formFields: Field[];
    search?: string;
    addButtonText?: string;
};

export default function MasterCrudPage({
    title,
    service,
    columns,
    formFields,
}: Props) {
    const [rows, setRows] = useState<RowData[]>([]);
    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);
    const [editData, setEditData] = useState<any>({});
    const [loading, setLoading] = useState(false);

    const loadData = async () => {
        setLoading(true);

        const res = await service.list({
            search,
            page: 1,
            limit: 100,
        });

        setRows(res.data || []);
        setLoading(false);
    };

    useEffect(() => {
        loadData();
    }, [search]);

    const handleSave = async () => {
        if (editData._id) {
            await service.update(editData._id, editData);
        } else {
            await service.add(editData);
        }

        setOpen(false);
        setEditData({});
        loadData();
    };

    const handleDelete = async (id: string) => {
        await service.delete(id);
        loadData();
    };

    const openAdd = () => {
        setEditData({});
        setOpen(true);
    };

    const openEdit = (row: RowData) => {
        setEditData(row);
        setOpen(true);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="page-header flex justify-between items-center">
                <div>
                    <h1 className="page-title font-display">{title}</h1>
                    <p className="page-description">
                        Manage {title.toLowerCase()} master data
                    </p>
                </div>

                <Button onClick={openAdd}>
                    <Plus size={16} className="mr-2" />
                    Add New
                </Button>
            </div>

            {/* Search */}
            <div className="relative max-w-sm">
                <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                    className="pl-9"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Table */}
            <div className="rounded-xl border bg-background overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="border-b bg-muted/50">
                        <tr>
                            {columns.map((col, i) => (
                                <th
                                    key={i}
                                    className="text-left px-4 py-3 font-medium"
                                >
                                    {col.header}
                                </th>
                            ))}
                            <th className="px-4 py-3 text-left">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={columns.length + 1}
                                    className="text-center py-8"
                                >
                                    Loading...
                                </td>
                            </tr>
                        ) : rows.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length + 1}
                                    className="text-center py-8 text-muted-foreground"
                                >
                                    No Data Found
                                </td>
                            </tr>
                        ) : (
                            rows.map((row, index) => (
                                <tr key={row._id} className="border-b">
                                    {columns.map((col, i) => (
                                        <td key={i} className="px-4 py-3">
                                            {col.render
                                                ? col.render(row, index)
                                                : row[col.key || ""]}
                                        </td>
                                    ))}

                                    <td className="px-4 py-3 flex gap-2">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => openEdit(row)}
                                        >
                                            <Pencil size={14} />
                                        </Button>

                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            onClick={() => handleDelete(row._id)}
                                        >
                                            <Trash2 size={14} />
                                        </Button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>
                            {editData._id ? "Edit Details" : "Add Details"}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="grid grid-cols-2 gap-4">
                        {formFields.map((field) => (
                            <div key={field.name} className="space-y-2">
                                <label className="text-sm font-medium">
                                    {field.label}
                                </label>

                                {field.type === "textarea" ? (
                                    <textarea
                                        className="w-full border rounded-md px-3 py-2"
                                        rows={4}
                                        placeholder={field.placeholder}
                                        value={editData[field.name] || ""}
                                        onChange={(e) =>
                                            setEditData({
                                                ...editData,
                                                [field.name]: e.target.value,
                                            })
                                        }
                                    />
                                ) : (
                                    <Input
                                        type={field.type || "text"}
                                        placeholder={field.placeholder}
                                        value={editData[field.name] || ""}
                                        onChange={(e) =>
                                            setEditData({
                                                ...editData,
                                                [field.name]:
                                                    field.type === "number"
                                                        ? Number(e.target.value)
                                                        : e.target.value,
                                            })
                                        }
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button
                            variant="outline"
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </Button>

                        <Button onClick={handleSave}>Save</Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}