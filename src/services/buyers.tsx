import { createMockCrudService } from "./mock-crud";

const crud = createMockCrudService({
    storageKey: "mock-buyers",
    seedPath: "DATA_MASTER.BUYERS",
    idPrefix: "BUY",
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
