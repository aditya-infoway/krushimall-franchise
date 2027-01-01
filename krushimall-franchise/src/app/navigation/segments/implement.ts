import { NavigationTree } from "@/@types/navigation";

export const implement: NavigationTree = {
  id: "implement",
  type: "root",
  title: "Implement",
  icon: "master",
  path: "/implement",
  childs: [
    {
      id: "implementcategory",
      type: "item",
      title: "Category",
      path: "/implement/implementcategory",
    },
    {
      id: "implementbrand",
      type: "item",
      title: "Brand",
      path: "/implement/implementbrand",
    },
    {
      id: "implementmodel",
      type: "item",
      title: "Model",
      path: "/implement/implementmodel",
    },
    {
      id: "implementvariant",
      type: "item",
      title: "Variant",
      path: "/implement/variant",
    },
    {
      id: "implementvariant",
      type: "item",
      title: "Implement Variant",
      path: "/implement/implementvariant",
    },

    {
      id: "implementcolour",
      type: "item",
      title: "Colour",
      path: "/implement/implementcolour",
    },
    {
      id: "createimplement",
      type: "item",
      title: "Create Implement",
      path: "/implement/createimplement",
    },
    {
      id: "createimplement",
      type: "item",
      title: "Implement Website Varaint",
      path: "/implement/implement-website-varaint",
    },
    {
      id: "implement",
      type: "item",
      title: "Implement Purchase",
      path: "/implement/implement-purchase",
    },
     {
      id: "implement",
      type: "item",
      title: "Implement Sales",
      path: "/implement/implement-sales",
    },
  ],
};
