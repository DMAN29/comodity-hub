// src/components/shared/DispatchInputPage.tsx

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    Plus,
    Pencil,
    Trash2,
    Truck,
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

import ordersService from "@/services/orders";

type Props = {
    title: string;
    service: any;
    search?: string;
    addButtonText?: string;
};

export default function DispatchInputPage({
    title,
    service,
    search = "",
    addButtonText = "Create Dispatch",
}: Props) {
    const [rows, setRows] =
        useState<any[]>([]);

    const [orders, setOrders] =
        useState<any[]>([]);

    const [open, setOpen] =
        useState(false);

    const [editData, setEditData] =
        useState<any>({});

    const [loading, setLoading] =
        useState(false);

    const loadData = async () => {
        setLoading(true);

        const res =
            await service.list({
                search,
                page: 1,
                limit: 1000,
            });

        setRows(res.data || []);
        setLoading(false);
    };

    const loadOrders =
        async () => {
            const res =
                await ordersService.list({
                    page: 1,
                    limit: 1000,
                });

            setOrders(
                Array.isArray(res?.data)
                    ? res.data
                    : []
            );
        }

    useEffect(() => {
        loadData();
        loadOrders();
    }, [search]);

    const openAdd = () => {
        setEditData({
            date:
                new Date()
                    .toISOString()
                    .slice(0, 10),

            gstRate: 0,
            freightAdvance: 0,
            otherCharges: 0,
        });

        setOpen(true);
    };

    const openEdit = (
        row: any
    ) => {
        setEditData(row);
        setOpen(true);
    };

    const handleDelete =
        async (id: string) => {
            await service.delete(id);
            loadData();
        };

    const handleSave =
        async () => {
            if (editData._id) {
                await service.update(
                    editData._id,
                    editData
                );
            } else {
                await service.add(
                    editData
                );
            }

            setOpen(false);
            setEditData({});
            loadData();
        };

    const onOrderSelect = (
        value: string
    ) => {
        const row = orders.find(
            (x) =>
                x.orderNo === value
        );

        if (!row) return;

        setEditData({
            ...editData,
            orderNo:
                row.orderNo,
            sellerName:
                row.sellerName,
            buyerName:
                row.buyerName,
            itemName:
                row.commodity,
            hsnCode: row.hsn,
            rate: row.rate,
            packing:
                row.packaging,
            type: row.type,
            place:
                row.placeOfDelivery,
        });
    };

    const totalWeight =
        useMemo(() => {
            return rows.reduce(
                (sum, item) =>
                    sum +
                    Number(
                        item.weight || 0
                    ),
                0
            );
        }, [rows]);

    const totalAmount =
        useMemo(() => {
            return rows.reduce(
                (sum, item) =>
                    sum +
                    Number(
                        item.netAmount ||
                        0
                    ),
                0
            );
        }, [rows]);

    return (
        <div className="space-y-6">
            {/* KPI */}
            <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border p-5">
                    <p className="text-xs text-muted-foreground uppercase">
                        Total Dispatch
                    </p>

                    <h3 className="mt-2 text-3xl font-bold">
                        {rows.length}
                    </h3>
                </div>

                <div className="rounded-xl border p-5">
                    <p className="text-xs text-muted-foreground uppercase">
                        Weight
                    </p>

                    <h3 className="mt-2 text-3xl font-bold">
                        {totalWeight}
                    </h3>
                </div>

                <div className="rounded-xl border p-5">
                    <Button
                        onClick={
                            openAdd
                        }
                        className="w-full"
                    >
                        <Plus className="mr-2 h-4 w-4" />
                        {
                            addButtonText
                        }
                    </Button>

                    <h3 className="mt-3 text-2xl font-bold">
                        ₹
                        {totalAmount.toLocaleString()}
                    </h3>
                </div>
            </div>

            {/* TABLE */}
            <div className="rounded-xl border overflow-auto">
                <table className="w-full min-w-[1600px] text-sm">
                    <thead className="bg-muted">
                        <tr>
                            {[
                                "S.No",
                                "Voucher",
                                "Order",
                                "Date",
                                "Buyer",
                                "Seller",
                                "Item",
                                "Bags",
                                "Weight",
                                "Rate",
                                "Net",
                                "Truck",
                                "Place",
                                "Action",
                            ].map(
                                (
                                    head
                                ) => (
                                    <th
                                        key={
                                            head
                                        }
                                        className="px-3 py-3 text-left"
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
                        {rows.map(
                            (
                                row,
                                index
                            ) => (
                                <tr
                                    key={
                                        row._id
                                    }
                                    className="border-t"
                                >
                                    <td className="px-3 py-2">
                                        {index +
                                            1}
                                    </td>

                                    <td className="px-3 py-2 font-semibold">
                                        {
                                            row.voucherNo
                                        }
                                    </td>

                                    <td className="px-3 py-2">
                                        {
                                            row.orderNo
                                        }
                                    </td>

                                    <td className="px-3 py-2">
                                        {
                                            row.date
                                        }
                                    </td>

                                    <td className="px-3 py-2">
                                        {
                                            row.buyerName
                                        }
                                    </td>

                                    <td className="px-3 py-2">
                                        {
                                            row.sellerName
                                        }
                                    </td>

                                    <td className="px-3 py-2">
                                        {
                                            row.itemName
                                        }
                                    </td>

                                    <td className="px-3 py-2">
                                        {
                                            row.bags
                                        }
                                    </td>

                                    <td className="px-3 py-2">
                                        {
                                            row.weight
                                        }
                                    </td>

                                    <td className="px-3 py-2">
                                        ₹
                                        {
                                            row.rate
                                        }
                                    </td>

                                    <td className="px-3 py-2 font-semibold">
                                        ₹
                                        {
                                            row.netAmount
                                        }
                                    </td>

                                    <td className="px-3 py-2">
                                        {
                                            row.truckNo
                                        }
                                    </td>

                                    <td className="px-3 py-2">
                                        {
                                            row.place
                                        }
                                    </td>

                                    <td className="px-3 py-2 flex gap-2">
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
                                    </td>
                                </tr>
                            )
                        )}
                    </tbody>
                </table>
            </div>

            {/* MODAL */}
            <Dialog
                open={open}
                onOpenChange={
                    setOpen
                }
            >
                <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>
                            {editData._id
                                ? "Edit Dispatch"
                                : "Create Dispatch"}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="grid grid-cols-3 gap-4">
                        <select
                            className="h-10 rounded-md border px-3"
                            value={
                                editData.orderNo ||
                                ""
                            }
                            onChange={(e) =>
                                onOrderSelect(
                                    e.target
                                        .value
                                )
                            }
                        >
                            <option value="">
                                Select Order
                            </option>

                            {orders.map(
                                (
                                    item
                                ) => (
                                    <option
                                        key={
                                            item._id
                                        }
                                    >
                                        {
                                            item.orderNo
                                        }
                                    </option>
                                )
                            )}
                        </select>

                        <Input
                            type="date"
                            value={
                                editData.date ||
                                ""
                            }
                            onChange={(e) =>
                                setEditData({
                                    ...editData,
                                    date:
                                        e.target
                                            .value,
                                })
                            }
                        />

                        <Input
                            placeholder="Bags"
                            value={
                                editData.bags ||
                                ""
                            }
                            onChange={(e) =>
                                setEditData({
                                    ...editData,
                                    bags:
                                        Number(
                                            e
                                                .target
                                                .value
                                        ),
                                })
                            }
                        />

                        <Input
                            placeholder="Truck No"
                            value={
                                editData.truckNo ||
                                ""
                            }
                            onChange={(e) =>
                                setEditData({
                                    ...editData,
                                    truckNo:
                                        e.target
                                            .value,
                                })
                            }
                        />

                        <Input
                            placeholder="Invoice No"
                            value={
                                editData.invoiceNumber ||
                                ""
                            }
                            onChange={(e) =>
                                setEditData({
                                    ...editData,
                                    invoiceNumber:
                                        e.target
                                            .value,
                                })
                            }
                        />

                        <Input
                            placeholder="Transport"
                            value={
                                editData.transportName ||
                                ""
                            }
                            onChange={(e) =>
                                setEditData({
                                    ...editData,
                                    transportName:
                                        e.target
                                            .value,
                                })
                            }
                        />

                        <Input
                            placeholder="Place"
                            value={
                                editData.place ||
                                ""
                            }
                            onChange={(e) =>
                                setEditData({
                                    ...editData,
                                    place:
                                        e.target
                                            .value,
                                })
                            }
                        />

                        <Input
                            placeholder="Driver Number"
                            value={
                                editData.driverNumber ||
                                ""
                            }
                            onChange={(e) =>
                                setEditData({
                                    ...editData,
                                    driverNumber:
                                        e.target
                                            .value,
                                })
                            }
                        />

                        <Input
                            placeholder="Freight Advance"
                            value={
                                editData.freightAdvance ||
                                ""
                            }
                            onChange={(e) =>
                                setEditData({
                                    ...editData,
                                    freightAdvance:
                                        Number(
                                            e
                                                .target
                                                .value
                                        ),
                                })
                            }
                        />

                        <div className="col-span-3">
                            <textarea
                                rows={4}
                                className="w-full rounded-md border px-3 py-2"
                                placeholder="Remarks"
                                value={
                                    editData.remarks ||
                                    ""
                                }
                                onChange={(e) =>
                                    setEditData({
                                        ...editData,
                                        remarks:
                                            e.target
                                                .value,
                                    })
                                }
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-5">
                        <Button
                            variant="outline"
                            onClick={() =>
                                setOpen(
                                    false
                                )
                            }
                        >
                            Cancel
                        </Button>

                        <Button
                            onClick={
                                handleSave
                            }
                        >
                            Save Dispatch
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}