// src/services/co-brokers.ts

import { createMockCrudService } from "./mock-crud";

const crud = createMockCrudService({
    storageKey: "mock-co-brokers",
    seedPath: "DATA_MASTER.CO_BROKERS",
    idPrefix: "COB",
});

export default class service {
    static list(data) {
        return crud.list(data);
    }

    static add(data) {
        return crud.add(data);
    }

    static update(id, data) {
        return crud.update(id, data);
    }

    static delete(id) {
        return crud.delete(id);
    }
}