import { NavigationTree } from "@/@types/navigation";

export const irrigation: NavigationTree = {
  id: "irrigation",
  type: "root",
  title: "Irrigation",
  icon: "irrigation",
  path: "/irrigation",
  childs: [
    {
      id: "irrigation",
      type: "item",
      title: "Brand",
      path: "/irrigation/IrrigationBrandPage",
    },
    {
      id: "irrigation",
      type: "item",
      title: "Irrigation Item",
      path: "/irrigation/IrrigationItemPage",
    },
    {
      id: "irrigation",
      type: "item",
      title: "Irrigation Purchase Register",
      path: "/irrigation/irrigation-purchase",
    },
    {
      id: "irrigation",
      type: "item",
      title: "Irrigation Sales Register",
      path: "/irrigation/irrigation-sales",
    },
  ],
};
