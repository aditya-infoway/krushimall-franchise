import { NavigationTree } from "@/@types/navigation";

export const usermaster: NavigationTree = {
  id: "usermaster",
  type: "root",
  title: "User Master",
  icon: "user",
  path: "/usermaster",
  childs: [
    {
      id: "account",
      type: "item",
      title: "Create Account",
      path: "/usermaster/account",
    },

    // {
    //  id: "employee",
    //  type: "item",
    //  title: "Create Employee",
    //  path: "/usermaster/employee",

    // },
    // {
    //  id: "createbroker",
    //  type: "item",
    //  title: "Create Broker",
    //  path: "/usermaster/createbroker",

    // },
    //   {
    //  id: "branch",
    //  type: "item",
    //  title: "Create Branch",
    //  path: "/usermaster/branch",

    // },
       { id: "divider-usermaster", type: "divider" },

    // Enquiry Master section
    {
      id: "enquirymaster-label",
      type: "title",
      title: "Enquiry Master",
    },
    {
      id: "enquirytype",
      type: "item",
      title: "Enquiry Type",
      path: "/enquirysettings/enquirytype",
    },
    {
      id: "enquirysource",
      type: "item",
      title: "Enquiry Source",
      path: "/enquirysettings/enquirysource",
    },
    {
      id: "profession",
      type: "item",
      title: "Profession",
      path: "/enquirysettings/profession",
    },
    {
      id: "banker",
      type: "item",
      title: "Banker",
      path: "/enquirysettings/banker",
    },
    {
      id: "finance",
      type: "item",
      title: "Finance",
      path: "/enquirysettings/finance",
    },
    {
      id: "enquirystatus",
      type: "item",
      title: "Enquiry Status",
      path: "/enquirysettings/enquirystatus",
    },
  ],
};
