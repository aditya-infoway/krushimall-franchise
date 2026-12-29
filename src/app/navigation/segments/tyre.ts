import { NavigationTree } from "@/@types/navigation";

export const tyre: NavigationTree = {
  id: "tyre",
  type: "root",
  title: "Tyre",
  icon: "tyre",
  path: "/tyre",
  childs: [
    {
      id: "tyre",
      type: "item",
      title: "Brand",
      path: "/tyre/TyreBrand",
    },
    {
      id: "tyre",
      type: "item",
      title: "Tyre Item",
      path: "/tyre/TyreItem",
    },
    {
      id: "tyre",
      type: "item",
      title: "Tyre Purchase Register",
      path: "/tyre/tyre-purchase",
    },
  ],
};
