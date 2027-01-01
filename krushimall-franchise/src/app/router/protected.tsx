import { Navigate, RouteObject } from "react-router";

import AuthGuard from "@/middleware/AuthGuard";
import { DynamicLayout } from "../layouts/DynamicLayout";
// import { AppLayout } from "../layouts/AppLayout";

/**
 * Protected routes configuration
 * These routes require authentication to access
 * Uses AuthGuard middleware to verify user authentication
 */
const protectedRoutes: RouteObject = {
  id: "protected",
  Component: AuthGuard,
  children: [
    // Separate page
    {
      path: "select-company",
      lazy: async () => ({
        Component: (await import("@/app/pages/Auth/Selectecompany")).default,
      }),
    },

    // Dashboard pages only
    {
      Component: DynamicLayout,
      children: [
        {
          index: true,
          element: <Navigate to="/dashboards/dashboard" replace />,
        },
        {
          path: "dashboards",
          children: [
            {
              index: true,
              element: <Navigate to="dashboard" replace />,
            },

            {
              path: "dashboard",
              lazy: async () => ({
                Component: (await import("@/app/pages/dashboards/dashboard"))
                  .default,
              }),
            },
            {
              path: "inventory",
              lazy: async () => ({
                Component: (await import("@/app/pages/dashboards/inventory"))
                  .default,
              }),
            },
          ],
        },
        {
          path: "master",
          children: [
            {
              path: "category",
              lazy: async () => ({
                Component: (await import("@/app/pages/master/category"))
                  .default,
              }),
            },

            {
              path: "brand",
              lazy: async () => ({
                Component: (await import("@/app/pages/master/brand")).default,
              }),
            },

            {
              path: "subcategory",
              lazy: async () => ({
                Component: (await import("@/app/pages/master/subcategory"))
                  .default,
              }),
            },
            {
              path: "sub-subcategory",
              lazy: async () => ({
                Component: (await import("@/app/pages/master/sub-subcategory"))
                  .default,
              }),
            },

            {
              path: "year",
              lazy: async () => ({
                Component: (await import("@/app/pages/master/modelyear"))
                  .default,
              }),
            },

            {
              path: "color",
              lazy: async () => ({
                Component: (await import("@/app/pages/master/colour")).default,
              }),
            },

            {
              path: "variant",
              children: [
                {
                  index: true,
                  element: <Navigate to="create" replace />,
                },

                {
                  path: "create",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/master/variant/createvariant")
                    ).default,
                  }),
                },
                {
                  path: "website",
                  children: [
                    {
                      index: true,
                      lazy: async () => ({
                        Component: (
                          await import("@/app/pages/master/variant/websitevariantList")
                        ).default,
                      }),
                    },

                    {
                      path: "create",
                      lazy: async () => ({
                        Component: (
                          await import("@/app/pages/master/variant/WebsiteVariant")
                        ).default,
                      }),
                    },
                  ],
                },

                {
                  path: "showroom",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/master/variant/showroomvariant")
                    ).default,
                  }),
                },
              ],
            },
          ],
        },

        {
          path: "battery",
          children: [
            {
              path: "BatteryBrand",
              lazy: async () => ({
                Component: (await import("@/app/pages/battery/BatteryBrand"))
                  .default,
              }),
            },
            {
              path: "BatteryItem",
              lazy: async () => ({
                Component: (await import("@/app/pages/battery/BatteryItem"))
                  .default,
              }),
            },
            {
              path: "BarcodeManagerPage",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/battery/BarcodeManagerPage")
                ).default,
              }),
            },
            {
              path: "battery-purchase",
              children: [
                // ← nested children
                {
                  index: true,
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/battery/battery-purchase/battery")
                    ).default,
                  }),
                },
                {
                  path: "add",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/battery/battery-purchase/purchasebill")
                    ).default,
                  }),
                },
                {
                  path: "edit/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/battery/battery-purchase/purchasebill")
                    ).default,
                  }),
                },
                {
                  path: "inward/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/battery/battery-purchase/purchaseitemlist")
                    ).default,
                  }),
                },
              ],
            },

            {
              path: "battery-sales",
              children: [
                {
                  index: true,
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/battery/battery-sales/index")
                    ).default,
                  }),
                },
                {
                  path: "add",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/battery/battery-sales/sales-register")
                    ).default,
                  }),
                },
                {
                  path: "view/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/battery/battery-sales/view")
                    ).default,
                  }),
                },
              ],
            },
          ],
        },

        {
          path: "tyre",
          children: [
            {
              path: "TyreBrand",
              lazy: async () => ({
                Component: (await import("@/app/pages/tyre/TyreBrand")).default,
              }),
            },
            {
              path: "TyreItem",
              lazy: async () => ({
                Component: (await import("@/app/pages/tyre/TyreItem")).default,
              }),
            },
            {
              path: "TyreBarcodeManagerPage",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/tyre/TyreBarcodeManagerPage")
                ).default,
              }),
            },
            // ↓↓↓ THIS MUST BE A CHILD OF "tyre"
            {
              path: "tyre-purchase",
              children: [
                {
                  index: true,
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/tyre/tyre-purchase/tyre")
                    ).default,
                  }),
                },
                {
                  path: "add",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/tyre/tyre-purchase/purchasebill")
                    ).default,
                  }),
                },
                {
                  path: "edit/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/tyre/tyre-purchase/purchasebill")
                    ).default,
                  }),
                },
                {
                  path: "inward/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/tyre/tyre-purchase/purchaseitemlist")
                    ).default,
                  }),
                },
              ],
            },
            {
              path: "tyre-sales",
              children: [
                {
                  index: true,
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/tyre/tyre-sales/index")
                    ).default,
                  }),
                },
                {
                  path: "add",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/tyre/tyre-sales/sales-register")
                    ).default,
                  }),
                },
                {
                  path: "view/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/tyre/tyre-sales/view")
                    ).default,
                  }),
                },
              ],
            },
          ],
        },

        {
          path: "irrigation",
          children: [
            {
              path: "IrrigationBrandPage",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/irrigation/IrrigationBrandPage")
                ).default,
              }),
            },
            {
              path: "IrrigationItemPage",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/irrigation/IrrigationItemPage")
                ).default,
              }),
            },
            {
              path: "irrigation-purchase",
              children: [
                // ← nested children
                {
                  index: true,
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/irrigation/irrigation-purchase/irrigation")
                    ).default,
                  }),
                },
                {
                  path: "add",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/irrigation/irrigation-purchase/purchasebill")
                    ).default,
                  }),
                },
                {
                  path: "edit/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/irrigation/irrigation-purchase/purchasebill")
                    ).default,
                  }),
                },
                {
                  path: "inward/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/irrigation/irrigation-purchase/purchaseitemlist")
                    ).default,
                  }),
                },
              ],
            },
              {
              path: "irrigation-sales",
              children: [
                {
                  index: true,
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/irrigation/irrigation-sales/index")
                    ).default,
                  }),
                },
                {
                  path: "add",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/irrigation/irrigation-sales/sales-register")
                    ).default,
                  }),
                },
                {
                  path: "view/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/irrigation/irrigation-sales/view")
                    ).default,
                  }),
                },
              ],
            },
          ],
        },

        {
          path: "implement",
          children: [
            {
              path: "implementcategory",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/implement/implementcategory")
                ).default,
              }),
            },
            {
              path: "implementbrand",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/implement/implementbrand")
                ).default,
              }),
            },
            {
              path: "implementmodel",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/implement/implementmodel")
                ).default,
              }),
            },
            {
              path: "implementvariant",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/implement/implementvariant")
                ).default,
              }),
            },
            {
              path: "variant",
              lazy: async () => ({
                Component: (await import("@/app/pages/implement/variant"))
                  .default,
              }),
            },
            {
              path: "implementcolour",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/implement/implementcolour")
                ).default,
              }),
            },
            {
              path: "createimplement",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/implement/createimplement")
                ).default,
              }),
            },
            {
              path: "implement-website-varaint",
              children: [
                {
                  index: true,
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/implement/implementwebsitevariantList")
                    ).default,
                  }),
                },
                {
                  path: "create",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/implement/implement-website-varaint/index")
                    ).default,
                  }),
                },
              ],
            },

            {
              path: "implement-purchase",
              children: [
                {
                  index: true,
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/implement/Implement-purchase/implement")
                    ).default,
                  }),
                },
                {
                  path: "add",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/implement/Implement-purchase/Implementbill")
                    ).default,
                  }),
                },
                {
                  path: "add/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/implement/Implement-purchase/Implementbill")
                    ).default,
                  }),
                },
                {
                  path: "inward/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/implement/Implement-purchase/ImplementItemList")
                    ).default,
                  }),
                },
              ],
            },

            {
              path: "implement-sales",
              children: [
                {
                  index: true,
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/implement/implement-sales/index")
                    ).default,
                  }),
                },
                {
                  path: "add",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/implement/implement-sales/sales-register")
                    ).default,
                  }),
                },
                {
                  path: "view/:id",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/implement/implement-sales/view")
                    ).default,
                  }),
                },
              ],
            },
          ],
        },

        {
          path: "usermaster",
          children: [
            {
              path: "account",
              lazy: async () => ({
                Component: (await import("@/app/pages/usermaster/account"))
                  .default,
              }),
            },
            {
              path: "newaccount",
              lazy: async () => ({
                Component: (await import("@/app/pages/usermaster/newaccount"))
                  .default,
              }),
            },
            {
              path: "newaccount/:id", // For edit with ID param
              lazy: async () => ({
                Component: (await import("@/app/pages/usermaster/newaccount"))
                  .default,
              }),
            },
            {
              path: "employee",
              lazy: async () => ({
                Component: (await import("@/app/pages/usermaster/employee"))
                  .default,
              }),
            },
          ],
        },

        {
          path: "enquirysettings",
          children: [
            {
              path: "enquirytype",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/enquirysettings/enquirytype")
                ).default,
              }),
            },
            {
              path: "enquirysource",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/enquirysettings/enquirysource")
                ).default,
              }),
            },
            {
              path: "profession",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/enquirysettings/profession")
                ).default,
              }),
            },
            {
              path: "banker",
              lazy: async () => ({
                Component: (await import("@/app/pages/enquirysettings/banker"))
                  .default,
              }),
            },
            {
              path: "finance",
              lazy: async () => ({
                Component: (await import("@/app/pages/enquirysettings/finance"))
                  .default,
              }),
            },
            {
              path: "enquirystatus",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/enquirysettings/enquirystatus")
                ).default,
              }),
            },
          ],
        },

        {
          path: "goodscontrol",
          children: [
            {
              path: "implementinventory",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/goodscontrol/ImplementInventory")
                ).default,
              }),
            },
            {
              path: "BatteryInventory",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/goodscontrol/BatteryInventory")
                ).default,
              }),
            },
            {
              path: "BatteryInventory/history/:id",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/goodscontrol/BatteryStockHistory")
                ).default,
              }),
            },
            {
              path: "TyreInventory",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/goodscontrol/TyreInventory")
                ).default,
              }),
            },
            {
              path: "TyreStockHistory/history/:id",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/goodscontrol/TyreStockHistory")
                ).default,
              }),
            },
            {
              path: "IrrigationInventory",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/goodscontrol/IrrigationInventory")
                ).default,
              }),
            },
            {
              path: "IrrigationHistory/history/:id",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/goodscontrol/IrrigationHistory")
                ).default,
              }),
            },
          ],
        },

        {
          path: "accounting",
          children: [
            {
              path: "cash-payment",
              lazy: async () => ({
                Component: (await import("@/app/pages/accounting/cashpayment"))
                  .default,
              }),
            },
            {
              path: "cash-receipt",
              lazy: async () => ({
                Component: (await import("@/app/pages/accounting/cashreceipt"))
                  .default,
              }),
            },
            {
              path: "bank-payment",
              lazy: async () => ({
                Component: (await import("@/app/pages/accounting/bankpayment"))
                  .default,
              }),
            },
            {
              path: "bank-receipt",
              lazy: async () => ({
                Component: (await import("@/app/pages/accounting/bankreceipt"))
                  .default,
              }),
            },
            {
              path: "contra",
              lazy: async () => ({
                Component: (await import("@/app/pages/accounting/contra"))
                  .default,
              }),
            },
            {
              path: "journal-entries",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/accounting/journalentries")
                ).default,
              }),
            },
            {
              path: "debit-note",
              lazy: async () => ({
                Component: (await import("@/app/pages/accounting/debitnote"))
                  .default,
              }),
            },
            {
              path: "credit-note",
              lazy: async () => ({
                Component: (await import("@/app/pages/accounting/creditnote"))
                  .default,
              }),
            },
            {
              path: "ledgerdetails",
              children: [
                {
                  path: "ledgerreport",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/accounting/ledgerdetails/ledgerreport")
                    ).default,
                  }),
                },
                {
                  path: "ledgerdetails",
                  lazy: async () => ({
                    Component: (
                      await import("@/app/pages/accounting/ledgerdetails/ledgerdetails")
                    ).default,
                  }),
                },
              ],
            },
          ],
        },
        {
          path: "cash-bank",
          children: [
            {
              path: "cashbook",
              lazy: async () => ({
                Component: (await import("@/app/pages/cash-bank/cashbook"))
                  .default,
              }),
            },
            {
              path: "bankbook",
              lazy: async () => ({
                Component: (await import("@/app/pages/cash-bank/bankbook"))
                  .default,
              }),
            },
          ],
        },

        {
          path: "leadmaster",
          children: [
            {
              path: "leadbuilder",
              lazy: async () => ({
                Component: (await import("@/app/pages/leadmaster/leadbuilder"))
                  .default,
              }),
            },
            {
              path: "implement/Followup/:id",
              lazy: async () => ({
                Component: (await import("@/app/pages/leadmaster/followup"))
                  .default,
              }),
            },
            {
              path: "implement/followups/history/:id",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/leadmaster/followuphistory")
                ).default,
              }),
            },
            {
              path: "implement/quotation/edit/:id",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/leadmaster/implementquotationedit")
                ).default,
              }),
            },
            {
              path: "quotationhistory",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/leadmaster/implementQuotationHistory")
                ).default,
              }),
            },
            {
              path: "quotationhistory/:id",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/leadmaster/impQuotationHistoryDetails")
                ).default,
              }),
            },
            {
              path: "testdrivehistory",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/leadmaster/implementtextdrivehistory")
                ).default,
              }),
            },
            {
              path: "testdrivehistory/:id",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/leadmaster/imptextdrivehistoryDetails")
                ).default,
              }),
            },
            // {
            //   path: "deliverychallan",
            //   lazy: async () => ({
            //     Component: (
            //       await import("@/app/pages/leadmaster/deliverychallan/deliverychallan")
            //     ).default,
            //   }),
            // },
            // {
            //   path: "deliverychallan/create",
            //   lazy: async () => ({
            //     Component: (
            //       await import("@/app/pages/leadmaster/deliverychallan/createchallan")
            //     ).default,
            //   }),
            // },
          ],
        },
        {
          path: "followups",
          children: [
            {
              index: true,
              element: <Navigate to="todayfollowups" replace />,
            },
            {
              path: "todayfollowups",
              lazy: async () => ({
                Component: (await import("@/app/pages/followup/todayfolloups"))
                  .default,
              }),
            },
            {
              path: "follow-up/:id", // Add :id param
              lazy: async () => ({
                Component: (await import("@/app/pages/followup/follow-up"))
                  .default,
              }),
            },
            {
              path: "history/:id",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/followup/followuphistory")
                ).default,
              }),
            },
          ],
        },

        {
          path: "settings",
          lazy: async () => ({
            Component: (await import("@/app/pages/settings/Layout")).default,
          }),
          children: [
            {
              index: true,
              element: <Navigate to="general" replace />,
            },
            {
              path: "general",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/settings/sections/General")
                ).default,
              }),
            },
            {
              path: "appearance",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/settings/sections/Appearance")
                ).default,
              }),
            },
          ],
        },
      ],
    },
  ],
};

export { protectedRoutes };
