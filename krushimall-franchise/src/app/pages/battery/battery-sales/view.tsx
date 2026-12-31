// src/app/pages/battery/battery-sales/view.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeftIcon, PrinterIcon } from "@heroicons/react/24/outline";
import { Input } from "@/components/ui";
import emptyStateImage from "@/assets/notfound.png";
import apiHelper from "@/utils/apiHelper";

interface BatteryItem {
  id: string;
  batteryItemId?: number;
  itemName: string;
  itemCode: string;
  shortName: string;
  hsnCode: string;
  taxSlab: string;
  applicationType: string;
  batteryType: string;
  technology: string;
  voltage: string;
  capacityAh: string;
  cca: string;
  terminalPosition: string;
  warrantyMonths: string;
  proRataMonths: string;
  vehicleVariant: string;
  serialNo: string;
  qty: number;
  ratePer: string;
  gstPercent: string;
  amount: string;
  status: string;
}

const fmt = (n: number) =>
  n.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const BatterySalesView: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [sale, setSale] = useState<any>(null);
  const [rows, setRows] = useState<BatteryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("print") === "1") {
      setTimeout(() => window.print(), 500);
    }
  }, []);

  useEffect(() => {
    const fetchSale = async () => {
      try {
        setLoading(true);
        const res = await apiHelper.get(`/franchises/battery-sales/${id}`);
        const data = res.data || {};
        setSale(data);
        setRows(
          (data.items || []).map((item: any) => ({
            id: String(item.id),
            batteryItemId: item.batteryItemId ?? undefined,
            itemName: item.itemName || "",
            itemCode: item.itemCode || "",
            shortName: item.shortName || "",
            hsnCode: item.hsnCode || "",
            taxSlab: item.taxSlab != null ? String(item.taxSlab) : "",
            applicationType: item.applicationType || "",
            batteryType: item.batteryType || "",
            technology: item.technology || "",
            voltage: item.voltage || "",
            capacityAh: item.capacityAh != null ? String(item.capacityAh) : "",
            cca: item.cca != null ? String(item.cca) : "",
            terminalPosition: item.terminalPosition || "",
            warrantyMonths:
              item.warrantyMonths != null ? String(item.warrantyMonths) : "",
            proRataMonths:
              item.proRataMonths != null ? String(item.proRataMonths) : "",
            vehicleVariant: item.vehicleVariant || "",
            serialNo: item.serialNo || "",
            qty: Number(item.qty) || 0,
            ratePer: String(item.ratePer ?? "0"),
            gstPercent: String(item.gstPercent ?? "0"),
            amount: String(item.amount ?? "0"),
            status: item.status || "Pending",
          })),
        );
      } catch (err) {
        console.error("Failed to fetch battery sale:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchSale();
  }, [id]);

  const handleBack = () => navigate("/battery/battery-sales");
  const handlePrint = () => window.print();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          Loading sales bill...
        </span>
      </div>
    );
  }

  if (!sale) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 dark:bg-gray-900">
        <img
          src={emptyStateImage}
          alt="Not found"
          className="max-h-40 opacity-60"
        />
        <p className="text-sm text-gray-500">Sales record not found.</p>
        <button
          onClick={handleBack}
          className="bg-primary-500 hover:bg-primary-600 inline-flex items-center rounded-lg px-4 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeftIcon className="mr-1.5 size-4" /> Back
        </button>
      </div>
    );
  }

  const totalQuantity = rows.reduce((sum, r) => sum + Number(r.qty || 0), 0);
  const totalValue = rows.reduce(
    (sum, r) => sum + Number(r.ratePer || 0) * Number(r.qty || 1),
    0,
  );
  const totalGST = rows.reduce((sum, r) => {
    const lineTotal = Number(r.ratePer || 0) * Number(r.qty || 1);
    return sum + (lineTotal * Number(r.gstPercent || 0)) / 100;
  }, 0);

  const otherNum = Number(sale.otherCharge || 0);
  const discountNum = Number(sale.discount || 0);
  const newTaxableValue = totalValue + otherNum;
  const grandTotal = Number(
    sale.grandTotal ?? newTaxableValue + totalGST - discountNum,
  );

  const cashAmount = Number(sale.cashAmount || 0);
  const bankAmount = Number(sale.bankAmount || 0);
  const pendingAmount = Number(
    sale.pendingAmount ?? Math.max(0, grandTotal - cashAmount - bankAmount),
  );

  const cgst = Number(sale.cgst || 0);
  const sgst = Number(sale.sgst || 0);
  const igst = Number(sale.igst || 0);

  const terms = sale.terms || "Credit";
  const paymentMode = sale.paymentMode || "CHEQUE";

  const partyName =
    sale.account?.accountName || sale.accountName || sale.partyName || "-";

  const cashAccountName = sale.cashAccount?.accountName || "-";
  const bankAccountName = sale.bankAccount?.accountName || "-";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 print:bg-white">
      <div className="bg-white shadow-sm dark:bg-gray-800 print:shadow-none">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-3 border-b border-gray-200 px-4 py-3 sm:flex-row sm:items-center sm:px-6 sm:py-4 dark:border-gray-700 print:hidden">
          <h1 className="text-lg font-bold text-blue-600 underline sm:text-xl dark:text-blue-400">
            Battery Sales Bill — View
          </h1>
          <div className="flex w-full gap-2 sm:w-auto">
            <button
              onClick={handlePrint}
              className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 sm:flex-none dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
            >
              <PrinterIcon className="mr-1.5 size-4" />
              Print
            </button>
            <button
              onClick={handleBack}
              className="bg-primary-500 hover:bg-primary-600 inline-flex flex-1 cursor-pointer items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-white sm:flex-none"
            >
              <ArrowLeftIcon className="mr-1.5 size-4" />
              Back
            </button>
          </div>
        </div>

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:gap-4 sm:p-4 md:px-6 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Date
            </label>
            <Input
              value={sale.salesDate ? sale.salesDate.split("T")[0] : ""}
              readOnly
              className="w-full bg-gray-50 dark:bg-gray-700"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Party Name
            </label>
            <Input
              value={partyName}
              readOnly
              className="w-full bg-gray-50 dark:bg-gray-700"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Invoice No.
            </label>
            <Input
              value={sale.salesBillNo || ""}
              readOnly
              className="w-full bg-gray-50 dark:bg-gray-700"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Narration
            </label>
            <Input
              value={sale.narration || ""}
              readOnly
              className="w-full bg-gray-50 dark:bg-gray-700"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Barcode
            </label>
            <Input
              value={sale.barcode || ""}
              readOnly
              className="w-full bg-gray-50 dark:bg-gray-700"
            />
          </div>
        </div>

        {/* ITEM TABLE */}
        <div className="px-3 pb-3 sm:px-4 sm:pb-4 md:px-6">
          <div className="overflow-x-auto rounded border border-gray-200 dark:border-gray-700">
            <table className="w-full border-collapse text-sm">
              <thead className="bg-gray-100 dark:bg-gray-700">
                <tr>
                  <th className="min-w-15 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                    ITEM
                  </th>
                  <th className="min-w-45 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                    ITEM NAME
                  </th>
                  <th className="min-w-35 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                    ITEM CODE
                  </th>
                  <th className="min-w-35 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                    VOLTAGE
                  </th>
                  <th className="min-w-40 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                    SERIAL NO
                  </th>
                  <th className="min-w-20 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                    QTY
                  </th>
                  <th className="min-w-27.5 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                    RATE PER
                  </th>
                  <th className="min-w-22.5 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                    GST %
                  </th>
                  <th className="min-w-30 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                    AMOUNT
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, index) => (
                  <tr
                    key={r.id}
                    className={
                      index % 2 === 0
                        ? "bg-white dark:bg-gray-800/50"
                        : "bg-gray-50 dark:bg-gray-700/30"
                    }
                  >
                    <td className="border border-gray-500 px-3 py-2.5 text-center font-medium text-gray-500 dark:border-gray-500 dark:text-gray-400">
                      {index + 1}
                    </td>
                    <td className="border border-gray-500 px-3 py-2.5 font-medium whitespace-nowrap text-gray-900 dark:border-gray-500 dark:text-gray-200">
                      {r.itemName}
                    </td>
                    <td className="border border-gray-500 px-3 py-2.5 whitespace-nowrap text-gray-700 dark:border-gray-500 dark:text-gray-300">
                      {r.itemCode}
                    </td>
                    <td className="border border-gray-500 px-3 py-2.5 font-mono whitespace-nowrap text-gray-700 dark:border-gray-500 dark:text-gray-300">
                      {r.voltage}
                    </td>
                    <td className="border border-gray-500 px-3 py-2.5 font-mono whitespace-nowrap text-gray-700 dark:border-gray-500 dark:text-gray-300">
                      {r.serialNo || "-"}
                    </td>
                    <td className="border border-gray-500 px-3 py-2.5 text-center font-semibold text-gray-900 dark:border-gray-500 dark:text-gray-200">
                      {r.qty}
                    </td>
                    <td className="border border-gray-500 px-3 py-2.5 text-center text-gray-700 dark:border-gray-500 dark:text-gray-300">
                      {r.ratePer}
                    </td>
                    <td className="border border-gray-500 px-3 py-2.5 text-center text-gray-700 dark:border-gray-500 dark:text-gray-300">
                      {r.gstPercent}%
                    </td>
                    <td className="border border-gray-500 px-3 py-2.5 text-center font-semibold text-gray-900 dark:border-gray-500 dark:text-gray-200">
                      ₹{r.amount}
                    </td>
                  </tr>
                ))}

                {rows.length === 0 && (
                  <tr>
                    <td colSpan={9} className="py-12 text-center">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <img
                          src={emptyStateImage}
                          alt="No items"
                          className="max-h-32 w-auto opacity-60"
                        />
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          No items in this sales bill.
                        </span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Totals Bar */}
          <div className="mt-3 grid grid-cols-2 gap-4 border-t border-gray-200 pt-3 text-sm font-semibold dark:border-gray-700">
            <div className="text-center sm:text-left">
              <span className="text-gray-600 dark:text-gray-400">
                Total Quantity:{" "}
              </span>
              <span className="font-bold text-gray-900 dark:text-white">
                {totalQuantity}
              </span>
            </div>
            <div className="text-right">
              <span className="text-gray-600 dark:text-gray-400">
                Total Amount:{" "}
              </span>
              <span className="font-bold text-gray-900 dark:text-white">
                ₹{fmt(totalValue)}
              </span>
            </div>
          </div>
        </div>

        {/* CHARGES & SUMMARY */}
        <div className="grid grid-cols-1 gap-4 px-3 pb-4 sm:px-4 sm:pb-6 md:px-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="h-full rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800/50">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Other Charge
                  </label>
                  <Input
                    value={otherNum ? String(otherNum) : "0"}
                    readOnly
                    className="w-full bg-gray-50 dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Discount
                  </label>
                  <Input
                    value={discountNum ? String(discountNum) : "0"}
                    readOnly
                    className="w-full bg-gray-50 dark:bg-gray-700"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800/50">
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Total Value
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    ₹ {fmt(totalValue)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 pt-2 dark:border-gray-700/60">
                  <span className="text-gray-600 dark:text-gray-400">
                    Other Charge
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    ₹ {fmt(otherNum)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 pt-2 dark:border-gray-700/60">
                  <span className="text-gray-600 dark:text-gray-400">
                    New Taxable Value
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    ₹ {fmt(newTaxableValue)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 pt-2 dark:border-gray-700/60">
                  <span className="text-gray-600 dark:text-gray-400">
                    Discount
                  </span>
                  <span className="font-semibold text-red-600 dark:text-red-400">
                    - ₹ {fmt(discountNum)}
                  </span>
                </div>

                {igst > 0 ? (
                  <div className="flex items-center justify-between border-t border-gray-100 pt-2 dark:border-gray-700/60">
                    <span className="text-gray-600 dark:text-gray-400">IGST</span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      ₹ {fmt(igst)}
                    </span>
                  </div>
                ) : (
                  <>
                    {cgst > 0 && (
                      <div className="flex items-center justify-between border-t border-gray-100 pt-2 dark:border-gray-700/60">
                        <span className="text-gray-600 dark:text-gray-400">
                          CGST
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">
                          ₹ {fmt(cgst)}
                        </span>
                      </div>
                    )}
                    {sgst > 0 && (
                      <div className="flex items-center justify-between border-t border-gray-100 pt-2 dark:border-gray-700/60">
                        <span className="text-gray-600 dark:text-gray-400">
                          SGST
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">
                          ₹ {fmt(sgst)}
                        </span>
                      </div>
                    )}
                  </>
                )}

                <div className="flex items-center justify-between border-t border-gray-300 pt-2.5 dark:border-gray-600">
                  <span className="text-base font-bold text-gray-900 dark:text-white">
                    Grand Total
                  </span>
                  <span className="text-base font-bold text-blue-600 dark:text-blue-400">
                    ₹ {fmt(grandTotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PAYMENT TERMS SECTION */}
        <div className="px-3 pb-6 sm:px-4 md:px-6">
          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800/50">
            <h3 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-blue-400">
              <span>💳</span> Payment Terms
            </h3>

            <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="max-w-xs">
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Terms
                </label>
                <Input
                  value={terms}
                  readOnly
                  className="w-full bg-gray-50 dark:bg-gray-700"
                />
              </div>

              {terms === "Credit" && (
                <div className="max-w-xs">
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Due Date
                  </label>
                  <Input
                    value={sale.dueDate ? sale.dueDate.split("T")[0] : ""}
                    readOnly
                    className="w-full bg-gray-50 dark:bg-gray-700"
                  />
                </div>
              )}
            </div>

            {/* 4 Summary Cards */}
            <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-blue-100 bg-blue-50/70 p-3 dark:border-blue-900/40 dark:bg-blue-950/30">
                <div className="text-xs font-medium text-blue-700 dark:text-blue-300">
                  Grand Total
                </div>
                <div className="mt-1 text-base font-bold text-blue-700 dark:text-blue-300">
                  ₹ {fmt(grandTotal)}
                </div>
              </div>
              <div className="rounded-lg border border-green-100 bg-green-50/70 p-3 dark:border-green-900/40 dark:bg-green-950/30">
                <div className="text-xs font-medium text-green-700 dark:text-green-300">
                  Cash Amount
                </div>
                <div className="mt-1 text-base font-bold text-green-700 dark:text-green-300">
                  ₹ {fmt(cashAmount)}
                </div>
              </div>
              <div className="rounded-lg border border-purple-100 bg-purple-50/70 p-3 dark:border-purple-900/40 dark:bg-purple-950/30">
                <div className="text-xs font-medium text-purple-700 dark:text-purple-300">
                  Bank Amount
                </div>
                <div className="mt-1 text-base font-bold text-purple-700 dark:text-purple-300">
                  ₹ {fmt(bankAmount)}
                </div>
              </div>
              <div className="rounded-lg border border-orange-100 bg-orange-50/70 p-3 dark:border-orange-900/40 dark:bg-orange-950/30">
                <div className="text-xs font-medium text-orange-700 dark:text-orange-300">
                  {terms === "Credit" ? "Credit Amount" : "Pending Amount"}
                </div>
                <div className="mt-1 text-base font-bold text-orange-700 dark:text-orange-300">
                  ₹ {fmt(pendingAmount)}
                </div>
              </div>
            </div>

            {/* CASH PAYMENT BLOCK */}
            {(terms === "Cash" || terms === "Cash/Bank") && (
              <div className="mb-4 rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <div className="mb-3 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Cash Payment
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Cash Account
                    </label>
                    <Input
                      value={cashAccountName}
                      readOnly
                      className="w-full bg-gray-50 dark:bg-gray-700"
                    />
                  </div>
                  {terms === "Cash/Bank" && (
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Cash Amount
                      </label>
                      <Input
                        value={String(cashAmount)}
                        readOnly
                        className="w-full bg-gray-50 dark:bg-gray-700"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* BANK PAYMENT BLOCK */}
            {(terms === "Bank" || terms === "Cash/Bank") && (
              <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <div className="mb-3 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  Bank Payment
                </div>

                <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Bank Account
                    </label>
                    <Input
                      value={bankAccountName}
                      readOnly
                      className="w-full bg-gray-50 dark:bg-gray-700"
                    />
                  </div>
                  {terms === "Cash/Bank" && (
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Bank Amount
                      </label>
                      <Input
                        value={String(bankAmount)}
                        readOnly
                        className="w-full bg-gray-50 dark:bg-gray-700"
                      />
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Mode
                  </label>
                  <div className="flex flex-wrap gap-4">
                    {["NEFT", "RTGS", "IMPS", "CHEQUE", "UPI", "CARD"].map(
                      (mode) => (
                        <label
                          key={mode}
                          className="flex items-center gap-1.5 text-sm text-gray-800 dark:text-gray-200"
                        >
                          <input
                            type="radio"
                            readOnly
                            checked={paymentMode === mode}
                          />
                          {mode}
                        </label>
                      ),
                    )}
                  </div>
                </div>

                {paymentMode === "CHEQUE" && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Cheque No.
                      </label>
                      <Input
                        value={sale.chequeNo || ""}
                        readOnly
                        className="w-full bg-gray-50 dark:bg-gray-700"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Cheque Date
                      </label>
                      <Input
                        value={
                          sale.chequeDate
                            ? sale.chequeDate.split("T")[0]
                            : ""
                        }
                        readOnly
                        className="w-full bg-gray-50 dark:bg-gray-700"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Cheque Clear Date
                      </label>
                      <Input
                        value={
                          sale.clearDate ? sale.clearDate.split("T")[0] : ""
                        }
                        readOnly
                        className="w-full bg-gray-50 dark:bg-gray-700"
                      />
                    </div>
                  </div>
                )}

                <div className="mt-4">
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Narration
                  </label>
                  <Input
                    value={sale.bankNarration || ""}
                    readOnly
                    className="w-full bg-gray-50 dark:bg-gray-700"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BatterySalesView;