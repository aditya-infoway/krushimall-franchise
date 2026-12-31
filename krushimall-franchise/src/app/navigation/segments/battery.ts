import { NavigationTree } from "@/@types/navigation";

export const battery: NavigationTree = {
  id: "battery",
  type: "root",
  title: "Battery",
  icon: "battery",
  path: "/battery",
  childs: [
    {
      id: "battery",
      type: "item",
      title: "Brand",
      path: "/battery/BatteryBrand",
    },
    {
      id: "battery",
      type: "item",
      title: "Battery Item",
      path: "/battery/BatteryItem",
    },
    {
      id: "battery",
      type: "item",
      title: "Barcode Generator",
      path: "/battery/BarcodeManagerPage",
    },
    {
      id: "battery",
      type: "item",
      title: "Battery Purchase Register",
      path: "/battery/battery-purchase",
    },
    {
      id: "battery",
      type: "item",
      title: "Battery Sales Register",
      path: "/battery/battery-sales",
    },
  ],
};
