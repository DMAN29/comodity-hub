// src/services/orders.ts

import { createMockCrudService } from "./mock-crud";

const crud = createMockCrudService({
    storageKey: "mock-orders",
    seedPath: "DATA_MASTER.ORDERS",
    idPrefix: "ORD",
});

export default class service {
    static list(data: any) {
        return crud.list(data);
    }

    static add(data: any) {
        return crud.add(data);
    }

    static update(
        id: string,
        data: any
    ) {
        return crud.update(id, data);
    }

    static delete(id: string) {
        return crud.delete(id);
    }
}