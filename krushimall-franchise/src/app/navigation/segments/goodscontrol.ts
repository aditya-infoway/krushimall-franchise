import { NavigationTree } from "@/@types/navigation";

export const goodcontrol: NavigationTree = {
  id: "goodscontrol",
  type: "root",
  title: "Inventory",
  path: "/goodscontrol",
  icon: "control",
  childs: [
    {
      id: "implementinventory",
      type: "item",
      title: "Implement Inventory",
      path: "/goodscontrol/implementinventory",
    },
    {
      id: "BatteryInventory",
      type: "item",
      title: "Battery Inventory",
      path: "/goodscontrol/BatteryInventory",
    },
    {
      id: "TyreInventory",
      type: "item",
      title: "Tyre Inventory",
      path: "/goodscontrol/TyreInventory",
    },
    {
      id: "IrrigationInventory",
      type: "item",
      title: "Irrigation Inventory",
      path: "/goodscontrol/IrrigationInventory",
    },
  ],
};
