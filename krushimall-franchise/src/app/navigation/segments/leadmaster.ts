import { NavigationTree } from "@/@types/navigation";

export const leadmaster: NavigationTree = {
  id: "leadmaster",
  type: "root",
  title: "Lead Master",
  icon: "leadmaster",
  path: "/leadmaster",
  childs: [
    {
      id: "leadbuilder",
      type: "item",
      title: "New Implement Lead",
      path: "/leadmaster/leadbuilder",
    },
    {
      id: "implement-quotationhistory",
      type: "item",
      title: "Quotation History",
      path: "/leadmaster/quotationhistory",
    },
    {
      id: "implement-testdrivehistory",
      type: "item",
      title: "Testdrive History",
      path: "/leadmaster/testdrivehistory",
    },

    { id: "divider-implement", type: "divider" },
    // Goods Control Master section
    {
      id: "followups-label",
      type: "title",
      title: "Follow-ups",
    },
    {
      id: "todayfollowups",
      type: "item",
      title: "Today Followups",
      path: "followups/todayfollowups",
    },
  ],
};
