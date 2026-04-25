// src/components/shared/ShipmentInputPage.tsx

import { useEffect, useMemo, useState } from "react";
import {
    Plus,
    Pencil,
    Trash2,
    Search,
    Download,
    Package,
    Users,
    FileText,
    IndianRupee,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import seedConstants from "@/constants/mock-data";

type Props = {
    title: string;
    service: any;
    search?: string;
    addButtonText?: string;
    singleTable?: boolean;
};

const shipmentTypes = [
    "Domestic",
    "Export",
    "Nepal",
    "Bangladesh",
];

const buyers =
    seedConstants.DATA_MASTER.BUYERS || [];

const sellers =
    seedConstants.DATA_MASTER.SELLERS || [];

const items =
    seedConstants.DATA_MASTER.STOCK_ITEMS || [];

const coBrokers =
    seedConstants.DATA_MASTER.CO_BROKERS || [];

export default function ShipmentInputPage({
    title,
    service,
    search = "",
    addButtonText = "Add Order",
}: Props) {
    const [rows, setRows] = useState<any[]>([]);
    const [open, setOpen] = useState(false);
    const [editData, setEditData] =
        useState<any>({});
    const [loading, setLoading] =
        useState(false);
    const [localSearch, setLocalSearch] =
        useState("");

    const loadData = async () => {
        setLoading(true);

        const res = await service.list({
            search: search || localSearch,
            page: 1,
            limit: 1000,
        });

        setRows(res.data || []);
        setLoading(false);
    };

    useEffect(() => {
        loadData();
    }, [search, localSearch]);

    const handleSave = async () => {
        if (editData._id) {
            await service.update(
                editData._id,
                editData
            );
        } else {
            await service.add(editData);
        }

        setOpen(false);
        setEditData({});
        loadData();
    };

    const handleDelete = async (
        id: string
    ) => {
        await service.delete(id);
        loadData();
    };

    const openAdd = () => {
        setEditData({
            type: "Domestic",
            date: new Date()
                .toISOString()
                .slice(0, 10),
        });

        setOpen(true);
    };

    const openEdit = (row: any) => {
        setEditData(row);
        setOpen(true);
    };

    const totalOrders = rows.length;

    const totalQty = useMemo(() => {
        return rows.reduce(
            (sum, item) =>
                sum +
                Number(item.quantity || 0),
            0
        );
    }, [rows]);

    const totalValue = useMemo(() => {
        return rows.reduce(
            (sum, item) =>
                sum +
                Number(item.quantity || 0) *
                Number(item.rate || 0),
            0
        );
    }, [rows]);

    return (
        <div className="space-y-6">
            {/* KPI */}
            <div className="grid gap-4 md:grid-cols-4">
                <div className="rounded-2xl border bg-white p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase text-muted-foreground">
                        Total Orders
                    </p>

                    <h3 className="mt-3 text-3xl font-bold">
                        {totalOrders}
                    </h3>
                </div>

                <div className="rounded-2xl border bg-white p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase text-muted-foreground">
                        Volume
                    </p>

                    <h3 className="mt-3 text-3xl font-bold">
                        {totalQty}
                    </h3>
                </div>

                <div className="rounded-2xl border bg-white p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase text-muted-foreground">
                        Gross Value
                    </p>

                    <h3 className="mt-3 text-3xl font-bold">
                        ₹
                        {totalValue.toLocaleString()}
                    </h3>
                </div>

                <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-sm">
                    <p className="text-xs uppercase opacity-70">
                        Quick Action
                    </p>

                    <Button
                        onClick={openAdd}
                        className="mt-4 w-full bg-white text-slate-900 hover:bg-slate-100"
                    >
                        <Plus className="mr-2 h-4 w-4" />
                        {addButtonText}
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="rounded-2xl border bg-white shadow-sm">
                <div className="border-b p-5">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-2xl font-bold">
                                {title}
                            </h2>

                            <p className="text-sm text-muted-foreground">
                                Manage all
                                commodity
                                trade
                                orders
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <div className="relative w-[280px]">
                                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

                                <Input
                                    placeholder="Search orders..."
                                    className="pl-9"
                                    value={
                                        localSearch
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setLocalSearch(
                                            e
                                                .target
                                                .value
                                        )
                                    }
                                />
                            </div>

                            <Button variant="outline">
                                <Download className="mr-2 h-4 w-4" />
                                Export
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="overflow-auto">
                    <table className="w-full min-w-[1800px] text-sm">
                        <thead className="bg-slate-50">
                            <tr className="border-b">
                                {[
                                    "S.No",
                                    "Order No",
                                    "Date",
                                    "Seller",
                                    "Buyer",
                                    "Commodity",
                                    "HSN",
                                    "GST",
                                    "Qty",
                                    "Rate",
                                    "Place",
                                    "CD",
                                    "Type",
                                    "Packing",
                                    "Remarks",
                                    "Co Broker",
                                    "Seller Brokerage",
                                    "Buyer Brokerage",
                                    "Action",
                                ].map(
                                    (
                                        head
                                    ) => (
                                        <th
                                            key={
                                                head
                                            }
                                            className="px-4 py-3 text-left font-semibold"
                                        >
                                            {
                                                head
                                            }
                                        </th>
                                    )
                                )}
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan={
                                            19
                                        }
                                        className="py-10 text-center"
                                    >
                                        Loading...
                                    </td>
                                </tr>
                            ) : rows.length ===
                                0 ? (
                                <tr>
                                    <td
                                        colSpan={
                                            19
                                        }
                                        className="py-10 text-center"
                                    >
                                        No
                                        Orders
                                        Found
                                    </td>
                                </tr>
                            ) : (
                                rows.map(
                                    (
                                        row,
                                        index
                                    ) => (
                                        <tr
                                            key={
                                                row._id
                                            }
                                            className="border-b hover:bg-slate-50"
                                        >
                                            <td className="px-4 py-3">
                                                {index +
                                                    1}
                                            </td>

                                            <td className="px-4 py-3 font-semibold">
                                                {
                                                    row.orderNo
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.date
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.sellerName
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.buyerName
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.commodity
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.hsn
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.gst
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.quantity
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                ₹
                                                {
                                                    row.rate
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.placeOfDelivery
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.cashDiscount
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.type
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.packaging
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.remarks
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.coBrokerName
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.sellerBrokerage
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                {
                                                    row.buyerBrokerage
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                <div className="flex gap-2">
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            openEdit(
                                                                row
                                                            )
                                                        }
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                    </Button>

                                                    <Button
                                                        size="sm"
                                                        variant="destructive"
                                                        onClick={() =>
                                                            handleDelete(
                                                                row._id
                                                            )
                                                        }
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                )
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            <Dialog
                open={open}
                onOpenChange={setOpen}
            >
                <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold">
                            {editData._id
                                ? "Edit Order"
                                : "Create New Order"}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-6">
                        {/* Order Info */}
                        <div className="rounded-xl border p-5">
                            <div className="mb-4 flex items-center gap-2 font-semibold">
                                <FileText className="h-4 w-4" />
                                Order
                                Information
                            </div>

                            <div className="grid gap-4 md:grid-cols-3">
                                <Input
                                    placeholder="Order No"
                                    value={
                                        editData.orderNo ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setEditData(
                                            {
                                                ...editData,
                                                orderNo:
                                                    e
                                                        .target
                                                        .value,
                                            }
                                        )
                                    }
                                />

                                <Input
                                    type="date"
                                    value={
                                        editData.date ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setEditData(
                                            {
                                                ...editData,
                                                date: e
                                                    .target
                                                    .value,
                                            }
                                        )
                                    }
                                />

                                <select
                                    className="h-10 rounded-md border px-3"
                                    value={
                                        editData.type ||
                                        "Domestic"
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setEditData(
                                            {
                                                ...editData,
                                                type: e
                                                    .target
                                                    .value,
                                            }
                                        )
                                    }
                                >
                                    {shipmentTypes.map(
                                        (
                                            item
                                        ) => (
                                            <option
                                                key={
                                                    item
                                                }
                                            >
                                                {
                                                    item
                                                }
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>
                        </div>

                        {/* Parties */}
                        <div className="rounded-xl border p-5">
                            <div className="mb-4 flex items-center gap-2 font-semibold">
                                <Users className="h-4 w-4" />
                                Trading
                                Parties
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <select
                                    className="h-10 rounded-md border px-3"
                                    value={
                                        editData.sellerId ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        const row =
                                            sellers.find(
                                                (
                                                    x: any
                                                ) =>
                                                    x.id ==
                                                    e
                                                        .target
                                                        .value
                                            );

                                        setEditData(
                                            {
                                                ...editData,
                                                sellerId:
                                                    row?.id,
                                                sellerName:
                                                    row?.name,
                                            }
                                        );
                                    }}
                                >
                                    <option value="">
                                        Select
                                        Seller
                                    </option>

                                    {sellers.map(
                                        (
                                            item: any
                                        ) => (
                                            <option
                                                key={
                                                    item.id
                                                }
                                                value={
                                                    item.id
                                                }
                                            >
                                                {
                                                    item.name
                                                }
                                            </option>
                                        )
                                    )}
                                </select>

                                <select
                                    className="h-10 rounded-md border px-3"
                                    value={
                                        editData.buyerId ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        const row =
                                            buyers.find(
                                                (
                                                    x: any
                                                ) =>
                                                    x.id ==
                                                    e
                                                        .target
                                                        .value
                                            );

                                        setEditData(
                                            {
                                                ...editData,
                                                buyerId:
                                                    row?.id,
                                                buyerName:
                                                    row?.name,
                                            }
                                        );
                                    }}
                                >
                                    <option value="">
                                        Select
                                        Buyer
                                    </option>

                                    {buyers.map(
                                        (
                                            item: any
                                        ) => (
                                            <option
                                                key={
                                                    item.id
                                                }
                                                value={
                                                    item.id
                                                }
                                            >
                                                {
                                                    item.name
                                                }
                                            </option>
                                        )
                                    )}
                                </select>

                                <Input
                                    placeholder="Seller Brokerage"
                                    value={
                                        editData.sellerBrokerage ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setEditData(
                                            {
                                                ...editData,
                                                sellerBrokerage:
                                                    Number(
                                                        e
                                                            .target
                                                            .value
                                                    ),
                                            }
                                        )
                                    }
                                />

                                <Input
                                    placeholder="Buyer Brokerage"
                                    value={
                                        editData.buyerBrokerage ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setEditData(
                                            {
                                                ...editData,
                                                buyerBrokerage:
                                                    Number(
                                                        e
                                                            .target
                                                            .value
                                                    ),
                                            }
                                        )
                                    }
                                />
                            </div>
                        </div>

                        {/* Item */}
                        <div className="rounded-xl border p-5">
                            <div className="mb-4 flex items-center gap-2 font-semibold">
                                <Package className="h-4 w-4" />
                                Item
                                Details
                            </div>

                            <div className="grid gap-4 md:grid-cols-3">
                                <select
                                    className="h-10 rounded-md border px-3"
                                    value={
                                        editData.stockItemId ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        const row =
                                            items.find(
                                                (
                                                    x: any
                                                ) =>
                                                    x.id ==
                                                    e
                                                        .target
                                                        .value
                                            );

                                        setEditData(
                                            {
                                                ...editData,
                                                stockItemId:
                                                    row?.id,
                                                commodity:
                                                    row?.name,
                                                hsn: row?.hsn,
                                                gst: row?.gst,
                                            }
                                        );
                                    }}
                                >
                                    <option value="">
                                        Select
                                        Commodity
                                    </option>

                                    {items.map(
                                        (
                                            item: any
                                        ) => (
                                            <option
                                                key={
                                                    item.id
                                                }
                                                value={
                                                    item.id
                                                }
                                            >
                                                {
                                                    item.name
                                                }
                                            </option>
                                        )
                                    )}
                                </select>

                                <Input
                                    value={
                                        editData.hsn ||
                                        ""
                                    }
                                    readOnly
                                />

                                <Input
                                    value={
                                        editData.gst ||
                                        ""
                                    }
                                    readOnly
                                />

                                <Input
                                    placeholder="Quantity"
                                    value={
                                        editData.quantity ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setEditData(
                                            {
                                                ...editData,
                                                quantity:
                                                    Number(
                                                        e
                                                            .target
                                                            .value
                                                    ),
                                            }
                                        )
                                    }
                                />

                                <Input
                                    placeholder="Rate"
                                    value={
                                        editData.rate ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setEditData(
                                            {
                                                ...editData,
                                                rate: Number(
                                                    e
                                                        .target
                                                        .value
                                                ),
                                            }
                                        )
                                    }
                                />

                                <Input
                                    placeholder="Packaging"
                                    value={
                                        editData.packaging ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setEditData(
                                            {
                                                ...editData,
                                                packaging:
                                                    e
                                                        .target
                                                        .value,
                                            }
                                        )
                                    }
                                />
                            </div>
                        </div>

                        {/* Terms */}
                        <div className="rounded-xl border p-5">
                            <div className="mb-4 flex items-center gap-2 font-semibold">
                                <IndianRupee className="h-4 w-4" />
                                Terms &
                                Logistics
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <Input
                                    placeholder="Place of Delivery"
                                    value={
                                        editData.placeOfDelivery ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setEditData(
                                            {
                                                ...editData,
                                                placeOfDelivery:
                                                    e
                                                        .target
                                                        .value,
                                            }
                                        )
                                    }
                                />

                                <Input
                                    placeholder="Cash Discount"
                                    value={
                                        editData.cashDiscount ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setEditData(
                                            {
                                                ...editData,
                                                cashDiscount:
                                                    Number(
                                                        e
                                                            .target
                                                            .value
                                                    ),
                                            }
                                        )
                                    }
                                />

                                <select
                                    className="h-10 rounded-md border px-3"
                                    value={
                                        editData.coBrokerId ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        const row =
                                            coBrokers.find(
                                                (
                                                    x: any
                                                ) =>
                                                    x.id ==
                                                    e
                                                        .target
                                                        .value
                                            );

                                        setEditData(
                                            {
                                                ...editData,
                                                coBrokerId:
                                                    row?.id,
                                                coBrokerName:
                                                    row?.name,
                                            }
                                        );
                                    }}
                                >
                                    <option value="">
                                        Select
                                        Co
                                        Broker
                                    </option>

                                    {coBrokers.map(
                                        (
                                            item: any
                                        ) => (
                                            <option
                                                key={
                                                    item.id
                                                }
                                                value={
                                                    item.id
                                                }
                                            >
                                                {
                                                    item.name
                                                }
                                            </option>
                                        )
                                    )}
                                </select>

                                <textarea
                                    rows={4}
                                    className="rounded-md border px-3 py-2"
                                    placeholder="Remarks"
                                    value={
                                        editData.remarks ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setEditData(
                                            {
                                                ...editData,
                                                remarks:
                                                    e
                                                        .target
                                                        .value,
                                            }
                                        )
                                    }
                                />
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="flex justify-end gap-3">
                            <Button
                                variant="outline"
                                onClick={() =>
                                    setOpen(false)
                                }
                            >
                                Cancel
                            </Button>

                            <Button
                                onClick={handleSave}
                                className="bg-slate-900 text-white hover:bg-slate-800"
                            >
                                Save
                                Order
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}