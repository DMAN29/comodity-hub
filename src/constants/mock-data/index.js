import buyers from "./buyers";
import coBrokers from "./co-brokers";
import dispatches from "./dispatches";
import sellers from "./sellers";
import users from "./users";
import stocks from "./stocks";
import domesticShipments from "./shipments/domestic";
import exportShipments from "./shipments/export";
import nepalShipments from "./shipments/nepal";
import bangladeshShipments from "./shipments/bangladesh";
import orders from "./orders";

const constants = {
  USER: {
    ROLE: {
      ADMIN: "admin",
      SUPER_ADMIN: "superAdmin",
      VENDOR: "vendor",
    },
  },
  DATA_MASTER: {
    BUYERS: buyers,
    CO_BROKERS: coBrokers,
    SELLERS: sellers,
    STOCK_ITEMS: stocks,
    USERS: users,
    ORDERS: orders
  },
  SHIPMENT_TYPES: ["Domestic", "Export", "Nepal", "Bangladesh"],
  SHIPMENTS: {
    DOMESTIC: domesticShipments,
    EXPORT: exportShipments,
    NEPAL: nepalShipments,
    BANGLADESH: bangladeshShipments,
  },
  DISPATCHES: dispatches,
};

export default constants;
