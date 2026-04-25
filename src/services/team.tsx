// src/services/admins.ts

import { createMockCrudService } from "./mock-crud";

const crud = createMockCrudService({
    storageKey: "mock-admins",
    seedPath: "DATA_MASTER.USERS",
    idPrefix: "ADM",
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