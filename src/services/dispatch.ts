// src/services/dispatch.ts

import { createMockCrudService } from "./mock-crud";

const buildVoucherNo = (rows: any[]) => {
    const maxNumber = rows.reduce((acc, item) => {
        const value = Number(
            String(item.voucherNo || "").replace(/[^\d]/g, "")
        );

        return Number.isFinite(value)
            ? Math.max(acc, value)
            : acc;
    }, 0);

    return `TS${String(maxNumber + 1).padStart(5, "0")}`;
};

const toNumber = (value: any) =>
    Number(value || 0);

const getPackingWeight = (
    packing = ""
) => {
    const match =
        String(packing).match(
            /(\d+(\.\d+)?)/
        );

    return match
        ? Number(match[1])
        : 0;
};

const calculateDispatch = (
    data: any,
    existing = {}
) => {
    const merged = {
        ...existing,
        ...data,
    };

    const bags = toNumber(
        merged.bags
    );

    const packingWeight =
        getPackingWeight(
            merged.packing
        );

    const weight = Number(
        (
            (bags *
                packingWeight) /
            100
        ).toFixed(3)
    );

    const rate = toNumber(
        merged.rate
    );

    const grossAmount = Number(
        (
            weight * rate
        ).toFixed(2)
    );

    const freightAdvance =
        toNumber(
            merged.freightAdvance
        );

    const gstRate = toNumber(
        merged.gstRate
    );

    const gstAmount = Number(
        (
            ((grossAmount +
                freightAdvance) *
                gstRate) /
            100
        ).toFixed(2)
    );

    const otherCharges =
        toNumber(
            merged.otherCharges
        );

    const netAmount = Number(
        (
            grossAmount +
            freightAdvance +
            gstAmount +
            otherCharges
        ).toFixed(2)
    );

    return {
        ...merged,
        bags,
        weight,
        rate,
        grossAmount,
        freightAdvance,
        gstRate,
        gstAmount,
        otherCharges,
        netAmount,
    };
};

const crud =
    createMockCrudService({
        storageKey:
            "mock-dispatch-v1",

        seedPath:
            "DISPATCHES",

        idPrefix: "DSP",

        prepareCreate: (
            data: any,
            rows: any[]
        ) => ({
            ...calculateDispatch(
                data
            ),

            _id: `DSP-${Date.now()}`,

            voucherNo:
                data.voucherNo ||
                buildVoucherNo(rows),

            createdAt:
                new Date().toISOString(),
        }),

        prepareUpdate: (
            existing: any,
            data: any
        ) => ({
            ...calculateDispatch(
                data,
                existing
            ),

            _id: existing._id,

            voucherNo:
                existing.voucherNo,
        }),
    });

export default class dispatchService {
    static list(data?: any) {
        return crud.list(data);
    }

    static add(data: any) {
        return crud.add(data);
    }

    static update(
        id: string,
        data: any
    ) {
        return crud.update(
            id,
            data
        );
    }

    static delete(id: string) {
        return crud.delete(id);
    }
}