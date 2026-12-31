// src/pages/battery/BatteryBarcodeManagerPage.tsx
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  PaginationState,
  RowSelectionState,
  useReactTable,
} from "@tanstack/react-table";
import { useEffect, useMemo, useState } from "react";
import { Page } from "@/components/shared/Page";
import {
  Table,
  THead,
  TBody,
  Th,
  Tr,
  Td,
  Card,
  Button,
  Input,
} from "@/components/ui";
import apiHelper from "@/utils/apiHelper";
import { toast } from "sonner";
import { fuzzyFilter } from "@/utils/react-table/fuzzyFilter";
import {
  BatteryBarcodeItem,
  mapBatteryApiToItem,
  createPendingColumns,
  createGeneratedColumns,
  PrintLabelModal,
} from "./BarcodeManagerShared";
import { BarcodePagination } from "@/components/shared/table/BatteryBarcodeManagerPage";

// Battery-only endpoints (separate menu + separate backend later)
const BATTERY_API = {
  list: "/franchises/battery-barcode/list",
  set: "/franchises/battery-barcode/set",
  auto: "/franchises/battery-barcode/auto-generate",
  bulk: "/franchises/battery-barcode/bulk-generate",
};

export default function BatteryBarcodeManagerPage() {
  const [items, setItems] = useState<BatteryBarcodeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [globalFilter, setGlobalFilter] = useState("");
  const [activeTab, setActiveTab] = useState<"pending" | "generated">(
    "pending",
  );

  const [pendingRowSelection, setPendingRowSelection] =
    useState<RowSelectionState>({});
  const [generatedRowSelection, setGeneratedRowSelection] =
    useState<RowSelectionState>({});

  const [copies, setCopies] = useState<Record<string, number>>({});
  const [manualDraft, setManualDraft] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [bulkGenerating, setBulkGenerating] = useState(false);
  const [printOpen, setPrintOpen] = useState(false);
  const [printSingleId, setPrintSingleId] = useState<string | null>(null);

  const [pendingPagination, setPendingPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [generatedPagination, setGeneratedPagination] =
    useState<PaginationState>({ pageIndex: 0, pageSize: 10 });

  const fetchAll = async () => {
    setLoading(true);
    try {
      // apiHelper.get returns response.data directly
      const res = await apiHelper.get(BATTERY_API.list);
      if (res?.success) {
        setItems((res.data || []).map(mapBatteryApiToItem));
      } else {
        toast.error(res?.message || "Failed to fetch battery items.");
      }
    } catch {
      toast.error("Something went wrong while fetching battery items.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const pendingItems = useMemo(() => items.filter((i) => !i.barcode), [items]);
  const generatedItems = useMemo(() => items.filter((i) => i.barcode), [items]);

  const handleManualSave = async (itemId: string) => {
    const value = manualDraft[itemId] ?? "";
    setSavingId(itemId);
    try {
      const res = await apiHelper.put(BATTERY_API.set, {
        itemId: Number(itemId),
        barcode: value,
      });
      if (res?.success) {
        toast.success("Battery barcode saved.");
        fetchAll();
      } else {
        toast.error(res?.message || "Failed to save barcode.");
      }
    } catch {
      toast.error("Something went wrong while saving barcode.");
    } finally {
      setSavingId(null);
    }
  };

  const handleManualChange = (id: string, value: string) => {
    setManualDraft((prev) => ({ ...prev, [id]: value }));
  };

  const handleAutoGenerate = async (itemId: string) => {
    setGeneratingId(itemId);
    try {
      const res = await apiHelper.post(BATTERY_API.auto, {
        itemId: Number(itemId),
      });
      if (res?.success) {
        toast.success("Battery barcode generated.");
        fetchAll();
      } else {
        toast.error(res?.message || "Failed to generate barcode.");
      }
    } catch {
      toast.error("Something went wrong while generating barcode.");
    } finally {
      setGeneratingId(null);
    }
  };

  const handleBulkGenerate = async () => {
    const ids = Object.keys(pendingRowSelection).filter(
      (id) => pendingRowSelection[id],
    );
    if (!ids.length) {
      toast.error("Please select at least one pending battery item.");
      return;
    }
    setBulkGenerating(true);
    try {
      const res = await apiHelper.post(BATTERY_API.bulk, {
        itemIds: ids.map(Number),
      });
      if (res?.success) {
        toast.success("Battery barcodes generated.");
        setPendingRowSelection({});
        fetchAll();
      } else {
        toast.error(res?.message || "Failed to generate barcodes.");
      }
    } catch {
      toast.error("Something went wrong while generating barcodes.");
    } finally {
      setBulkGenerating(false);
    }
  };

  const pendingColumns = useMemo(
    () =>
      createPendingColumns({
        manualDraft,
        onManualChange: handleManualChange,
        onManualSave: handleManualSave,
        savingId,
        onAutoGenerate: handleAutoGenerate,
        generatingId,
      }),
    [manualDraft, savingId, generatingId],
  );

  const generatedColumns = useMemo(
    () =>
      createGeneratedColumns({
        copies,
        onCopiesChange: (id, value) =>
          setCopies((p) => ({ ...p, [id]: value })),
        onPrintOne: (id) => {
          setPrintSingleId(id);
          setCopies((p) => ({ ...p, [id]: p[id] || 1 }));
          setPrintOpen(true);
        },
        manualDraft,
        onManualChange: handleManualChange,
        onManualSave: handleManualSave,
        savingId,
      }),
    [copies, manualDraft, savingId],
  );

  const pendingTable = useReactTable({
    data: pendingItems,
    columns: pendingColumns,
    state: {
      globalFilter,
      rowSelection: pendingRowSelection,
      pagination: pendingPagination,
    },
    onPaginationChange: setPendingPagination,
    autoResetPageIndex: false, // stay on the same page after save or print
    getPaginationRowModel: getPaginationRowModel(),
    enableRowSelection: true,
    getRowId: (row) => row.id,
    filterFns: { fuzzy: fuzzyFilter },
    globalFilterFn: fuzzyFilter,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setPendingRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const generatedTable = useReactTable({
    data: generatedItems,
    columns: generatedColumns,
    state: {
      globalFilter,
      rowSelection: generatedRowSelection,
      pagination: generatedPagination,
    },
    onPaginationChange: setGeneratedPagination,
    autoResetPageIndex: false,
    getPaginationRowModel: getPaginationRowModel(),
    enableRowSelection: true,
    getRowId: (row) => row.id,
    filterFns: { fuzzy: fuzzyFilter },
    globalFilterFn: fuzzyFilter,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setGeneratedRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const activeTable = activeTab === "pending" ? pendingTable : generatedTable;

  const selectedGeneratedForPrint = useMemo(() => {
    if (printSingleId) {
      const item = generatedItems.find((i) => i.id === printSingleId);
      return item ? [{ item, copies: copies[item.id] || 1 }] : [];
    }
    const ids = Object.keys(generatedRowSelection).filter(
      (id) => generatedRowSelection[id],
    );
    return generatedItems
      .filter((i) => ids.includes(i.id))
      .map((item) => ({ item, copies: copies[item.id] || 1 }));
  }, [generatedItems, generatedRowSelection, copies, printSingleId]);

  return (
    <Page title="Battery Barcode Manager">
      <div className="transition-content w-full px-(--margin-x) pb-8">
        <div className="flex items-center justify-between py-5">
          <div>
            <h2 className="dark:text-dark-50 text-xl font-bold text-gray-800">
              Battery Barcode Manager
            </h2>
            <p className="dark:text-dark-300 text-sm text-gray-500">
              Generate, manage &amp; print battery labels
            </p>
          </div>
          <Button onClick={fetchAll} variant="outlined">
            Refresh
          </Button>
        </div>

        <Card className="p-4">
          <div className="dark:border-dark-500 mb-4 flex gap-4 border-b border-gray-200">
            {(["pending", "generated"] as const).map((tab) => (
              <button
                key={tab}
                className={`border-b-2 px-1 pb-2 text-sm font-medium ${
                  activeTab === tab
                    ? "border-primary-600 text-primary-600 cursor-pointer"
                    : "cursor-pointer border-transparent text-gray-500"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "pending"
                  ? `Pending (${pendingItems.length})`
                  : `Generated (${generatedItems.length})`}
              </button>
            ))}
          </div>

          <div className="mb-4 flex items-center justify-between gap-3">
            <Input
              value={globalFilter}
              onChange={(e) => {
                setGlobalFilter(e.target.value);
                setPendingPagination((p) => ({ ...p, pageIndex: 0 }));
                setGeneratedPagination((p) => ({ ...p, pageIndex: 0 }));
              }}
              placeholder="Search battery item..."
              className="max-w-xs"
            />
            {activeTab === "pending" ? (
              <Button
                color="primary"
                onClick={handleBulkGenerate}
                disabled={bulkGenerating}
              >
                {bulkGenerating
                  ? "Generating..."
                  : `Generate (${Object.values(pendingRowSelection).filter(Boolean).length})`}
              </Button>
            ) : (
              <Button
                color="primary"
                onClick={() => {
                  setPrintSingleId(null);
                  setPrintOpen(true);
                }}
                disabled={
                  Object.values(generatedRowSelection).filter(Boolean)
                    .length === 0
                }
              >
                Print
              </Button>
            )}
          </div>

          <div className="table-wrapper min-w-full grow overflow-x-auto">
            <Table hoverable className="w-full text-left rtl:text-right">
              <THead>
                {activeTable.getHeaderGroups().map((hg) => (
                  <Tr key={hg.id}>
                    {hg.headers.map((header) => (
                      <Th
                        key={header.id}
                        className="dark:bg-dark-800 dark:text-dark-100 bg-gray-200 font-semibold text-gray-800 uppercase first:ltr:rounded-tl-lg last:ltr:rounded-tr-lg"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </Th>
                    ))}
                  </Tr>
                ))}
              </THead>
              <TBody>
                {loading && items.length === 0 ? (
                  <Tr>
                    <Td
                      colSpan={activeTable.getAllColumns().length}
                      className="py-6 text-center"
                    >
                      Loading...
                    </Td>
                  </Tr>
                ) : activeTable.getRowModel().rows.length === 0 ? (
                  <Tr>
                    <Td
                      colSpan={activeTable.getAllColumns().length}
                      className="py-6 text-center"
                    >
                      {activeTab === "pending"
                        ? "No pending battery items found."
                        : "No generated battery barcodes found."}
                    </Td>
                  </Tr>
                ) : (
                  activeTable.getRowModel().rows.map((row) => (
                    <Tr
                      key={row.id}
                      className="dark:border-b-dark-500 relative border-y border-transparent border-b-gray-200"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <Td
                          key={cell.id}
                          className="dark:bg-dark-900 relative bg-white"
                        >
                          {cell.column.id === "select"
                            ? flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext(),
                              )
                            : (cell.column.columnDef.cell as any)(
                                cell.getContext(),
                              )}
                        </Td>
                      ))}
                    </Tr>
                  ))
                )}
              </TBody>
            </Table>
          </div>
        </Card>
         <BarcodePagination table={activeTable} />
      </div>

      <PrintLabelModal
        isOpen={printOpen}
        close={() => {
          setPrintOpen(false);
          setPrintSingleId(null);
        }}
        items={selectedGeneratedForPrint}
      />
    </Page>
  );
}
