// src/pages/tyre/TyreBarcodeManagerShared.tsx
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { XMarkIcon, PrinterIcon } from "@heroicons/react/24/outline";
import { ColumnDef } from "@tanstack/react-table";
import { Fragment, useMemo, useState } from "react";
import Barcode from "react-barcode";

import {
  SelectCell,
  SelectHeader,
} from "@/components/shared/table/SelectCheckbox";
import { Badge, Button, Input } from "@/components/ui";

// ----------------------------------------------------------------------
// Types
// ----------------------------------------------------------------------
export interface TyreBarcodeItem {
  id: string;
  tyreName: string;
  itemCode: string;
  brand: string;
  tyreType: string;
  tyreSize: string;
  mrp: string;
  salesPrice: string;
  stock: number;
  barcode: string;
  barcodeType?: "manual" | "generate";
}

export function mapTyreApiToItem(raw: any): TyreBarcodeItem {
  return {
    id: String(raw.id ?? raw.itemId ?? ""),
    tyreName: raw.tyreName ?? raw.name ?? "",
    itemCode: raw.itemCode ?? raw.codeNo ?? "",
    brand:
      typeof raw.tyreBrand === "object" && raw.tyreBrand
        ? raw.tyreBrand.brandName
        : (raw.brand ?? ""),
    tyreType: raw.tyreType ?? "",
    tyreSize: raw.tyreSize ?? "",
    mrp: String(raw.mrp ?? raw.MRP ?? "0"),
    salesPrice: String(raw.salesPrice ?? raw.sellingPrice ?? "0"),
    stock: Number(raw.openingStock ?? raw.stock ?? raw.quantity ?? 0),
    barcode: raw.barCode ?? raw.barcode ?? "",
    barcodeType:
      !raw.barCode || raw.barCode.startsWith("TYITM") ? "generate" : "manual",
  };
}

// ----------------------------------------------------------------------
// Barcode Preview
// ----------------------------------------------------------------------
export function BarcodePreview({
  value,
  height = 32,
  width = 1.2,
  fontSize = 8,
}: {
  value: string;
  height?: number;
  width?: number;
  fontSize?: number;
}) {
  if (!value) {
    return <span className="text-xs text-gray-400 italic">Not generated</span>;
  }
  return (
    <Barcode
      value={value}
      format="CODE128"
      height={height}
      width={width}
      fontSize={fontSize}
      margin={2}
      displayValue
    />
  );
}

// ----------------------------------------------------------------------
// Pending Columns
// ----------------------------------------------------------------------
interface PendingColsProps {
  manualDraft: Record<string, string>;
  onManualChange: (id: string, value: string) => void;
  onManualSave: (id: string) => void;
  savingId: string | null;
  onAutoGenerate: (id: string) => void;
  generatingId: string | null;
}

export function createPendingColumns({
  manualDraft,
  onManualChange,
  onManualSave,
  savingId,
  onAutoGenerate,
  generatingId,
}: PendingColsProps): ColumnDef<TyreBarcodeItem>[] {
  return [
    {
      id: "select",
      header: SelectHeader,
      cell: SelectCell,
      enableSorting: false,
    },
    {
      id: "srNo",
      header: "#",
      cell: ({ row }) => row.index + 1,
      enableSorting: false,
    },
    {
      id: "tyreName",
      accessorKey: "tyreName",
      header: "Tyre Name",
      cell: ({ getValue }) => (
        <span className="dark:text-dark-100 font-medium text-gray-800">
          {getValue<string>()}
        </span>
      ),
    },
    { id: "itemCode", accessorKey: "itemCode", header: "Item Code" },
    { id: "brand", accessorKey: "brand", header: "Brand" },
    { id: "tyreType", accessorKey: "tyreType", header: "Type" },
    {
      id: "tyreSize",
      accessorKey: "tyreSize",
      header: "Size",
      cell: ({ getValue }) => getValue<string>() || "—",
    },
    {
      id: "mrp",
      accessorKey: "mrp",
      header: "MRP",
      cell: ({ getValue }) => `₹${getValue<string>()}`,
    },
    {
      id: "stock",
      accessorKey: "stock",
      header: "Stock",
      cell: ({ getValue }) => {
        const stock = getValue<number>();
        return (
          <Badge color={stock > 0 ? "success" : "error"}>
            {stock > 0 ? `✓ ${stock}` : "Out"}
          </Badge>
        );
      },
    },
    {
      id: "manualBarcode",
      header: "Manual Barcode",
      enableSorting: false,
      cell: ({ row }) => {
        const id = row.original.id;
        return (
          <div className="flex gap-1.5">
            <Input
              value={manualDraft[id] ?? ""}
              onChange={(e) => onManualChange(id, e.target.value)}
              placeholder="Manual..."
              className="w-32"
            />
            <Button
              onClick={() => onManualSave(id)}
              disabled={savingId === id || !manualDraft[id]}
              className="px-2 text-xs"
            >
              {savingId === id ? "..." : "Save"}
            </Button>
          </div>
        );
      },
    },
    {
      id: "generatedBarcode",
      header: "Generated Barcode",
      enableSorting: false,
      cell: () => (
        <span className="text-xs text-orange-500 italic">Not generated</span>
      ),
    },
    {
      id: "actions",
      header: "Action",
      enableSorting: false,
      cell: ({ row }) => {
        const id = row.original.id;
        return (
          <Button
            color="primary"
            onClick={() => onAutoGenerate(id)}
            disabled={generatingId === id}
            className="text-xs"
          >
            {generatingId === id ? "..." : "Auto"}
          </Button>
        );
      },
    },
  ];
}

// ----------------------------------------------------------------------
// Generated Columns
// ----------------------------------------------------------------------
interface GeneratedColsProps {
  copies: Record<string, number>;
  onCopiesChange: (id: string, value: number) => void;
  onPrintOne: (id: string) => void;
  manualDraft: Record<string, string>;
  onManualChange: (id: string, value: string) => void;
  onManualSave: (id: string) => void;
  savingId: string | null;
}

export function createGeneratedColumns({
  copies,
  onCopiesChange,
  onPrintOne,
  manualDraft,
  onManualChange,
  onManualSave,
  savingId,
}: GeneratedColsProps): ColumnDef<TyreBarcodeItem>[] {
  return [
    {
      id: "select",
      header: SelectHeader,
      cell: SelectCell,
      enableSorting: false,
    },
    {
      id: "srNo",
      header: "#",
      cell: ({ row }) => row.index + 1,
      enableSorting: false,
    },
    {
      id: "tyreName",
      accessorKey: "tyreName",
      header: "Tyre Name",
      cell: ({ getValue }) => (
        <span className="dark:text-dark-100 font-medium text-gray-800">
          {getValue<string>()}
        </span>
      ),
    },
    {
      id: "brand",
      accessorKey: "brand",
      header: "Brand",
      cell: ({ getValue }) => (
        <Badge color="info">{getValue<string>() || "—"}</Badge>
      ),
    },
    { id: "tyreType", accessorKey: "tyreType", header: "Type" },
    {
      id: "tyreSize",
      accessorKey: "tyreSize",
      header: "Size",
      cell: ({ getValue }) => getValue<string>() || "—",
    },
    {
      id: "mrp",
      accessorKey: "mrp",
      header: "MRP",
      cell: ({ getValue }) => `₹${getValue<string>()}`,
    },
    {
      id: "salesPrice",
      accessorKey: "salesPrice",
      header: "S.Price",
      cell: ({ getValue }) => `₹${getValue<string>()}`,
    },
    {
      id: "stock",
      accessorKey: "stock",
      header: "Stock",
      cell: ({ getValue }) => {
        const stock = getValue<number>();
        return (
          <Badge color={stock > 0 ? "success" : "error"}>
            {stock > 0 ? `✓ ${stock}` : "Out"}
          </Badge>
        );
      },
    },
    {
      id: "barcode",
      accessorKey: "barcode",
      header: "Barcode",
      cell: ({ getValue }) => (
        <span className="font-mono text-xs">{getValue<string>()}</span>
      ),
    },
    {
      id: "copies",
      header: "Copies",
      enableSorting: false,
      cell: ({ row }) => {
        const id = row.original.id;
        const value = copies[id] ?? 0;
        return (
          <div className="flex items-center gap-1.5">
            <Button
              isIcon
              className="size-6"
              onClick={() => onCopiesChange(id, Math.max(0, value - 1))}
            >
              -
            </Button>
            <Input
              value={String(value)}
              onChange={(e) => onCopiesChange(id, Number(e.target.value) || 0)}
              className="w-14 text-center"
            />
            <Button
              isIcon
              className="size-6"
              onClick={() => onCopiesChange(id, value + 1)}
            >
              +
            </Button>
          </div>
        );
      },
    },
    {
      id: "preview",
      header: "Preview",
      enableSorting: false,
      cell: ({ row }) => (
        <BarcodePreview
          value={row.original.barcode}
          height={30}
          width={1}
          fontSize={8}
        />
      ),
    },
    {
      id: "print",
      header: "Print",
      enableSorting: false,
      cell: ({ row }) => (
        <Button
          variant="outlined"
          className="text-xs"
          onClick={() => onPrintOne(row.original.id)}
        >
          Print
        </Button>
      ),
    },
    {
      id: "update",
      header: "Update",
      enableSorting: false,
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex items-center gap-1.5">
            <Input
              value={manualDraft[item.id] ?? item.barcode}
              onChange={(e) => onManualChange(item.id, e.target.value)}
              disabled={item.barcodeType === "generate"}
              className="w-32 font-mono text-xs"
            />
            {item.barcodeType === "manual" && (
              <Button
                onClick={() => onManualSave(item.id)}
                disabled={savingId === item.id}
                className="px-2 text-xs"
              >
                {savingId === item.id ? "..." : "Save"}
              </Button>
            )}
          </div>
        );
      },
    },
  ];
}

// ----------------------------------------------------------------------
// Label Sizes & Print Modal
// ----------------------------------------------------------------------
interface LabelSize {
  id: string;
  label: string;
  labelWidth: number;
  labelHeight: number;
  cols: number;
}

export const LABEL_SIZES: LabelSize[] = [
  {
    id: "38x25-2",
    label: "38×25 mm (2/row)",
    labelWidth: 38,
    labelHeight: 25,
    cols: 2,
  },
  {
    id: "50x25-2",
    label: "50×25 mm (2/row)",
    labelWidth: 50,
    labelHeight: 25,
    cols: 2,
  },
  {
    id: "50x30-2",
    label: "50×30 mm (2/row)",
    labelWidth: 50,
    labelHeight: 30,
    cols: 2,
  },
  {
    id: "40x25-2",
    label: "40×25 mm (2/row)",
    labelWidth: 40,
    labelHeight: 25,
    cols: 2,
  },
  {
    id: "100x50-1",
    label: "100×50 mm (1/row)",
    labelWidth: 100,
    labelHeight: 50,
    cols: 1,
  },
  {
    id: "100x30-1",
    label: "100×30 mm (1/row)",
    labelWidth: 100,
    labelHeight: 30,
    cols: 1,
  },
  {
    id: "58x40-1",
    label: "58×40 mm (1/row)",
    labelWidth: 58,
    labelHeight: 40,
    cols: 1,
  },
];

interface PrintLabelModalProps {
  isOpen: boolean;
  close: () => void;
  items: { item: TyreBarcodeItem; copies: number }[];
}

export function PrintLabelModal({
  isOpen,
  close,
  items,
}: PrintLabelModalProps) {
  const [selectedSizeId, setSelectedSizeId] = useState("50x25-2");
  const selectedSize = LABEL_SIZES.find((s) => s.id === selectedSizeId)!;

  const pageWidth = useMemo(
    () =>
      selectedSize.labelWidth * selectedSize.cols + (selectedSize.cols - 1) * 2,
    [selectedSize],
  );

  const totalLabels = items.reduce((sum, i) => sum + (i.copies || 1), 0);

  const handlePrint = () => {
    const printWindow = window.open("", "_blank", "width=900,height=700");
    if (!printWindow) return;

    const labelsHtml = items
      .flatMap(({ item, copies }) =>
        Array.from({ length: copies || 1 }).map(
          () => `
            <div class="label">
              <div class="label-name">${item.tyreName}</div>
              <div class="label-sub">${item.brand} ${item.tyreType} ${item.tyreSize} &nbsp; ₹${item.salesPrice} &nbsp; MRP:₹${item.mrp}</div>
              <svg class="barcode" data-value="${item.barcode}"></svg>
            </div>`,
        ),
      )
      .join("");

    printWindow.document.write(`
      <html>
        <head>
          <title>Tyre Labels</title>
          <style>
            @page { size: ${pageWidth}mm ${selectedSize.labelHeight}mm; margin: 0; }
            body { margin: 0; font-family: sans-serif; }
            .sheet {
              display: grid;
              grid-template-columns: repeat(${selectedSize.cols}, ${selectedSize.labelWidth}mm);
              gap: 2mm;
            }
            .label {
              width: ${selectedSize.labelWidth}mm;
              height: ${selectedSize.labelHeight}mm;
              border: 1px dashed #999;
              box-sizing: border-box;
              padding: 1mm;
              text-align: center;
              overflow: hidden;
              page-break-inside: avoid;
            }
            .label-name { font-weight: bold; font-size: 8px; }
            .label-sub { font-size: 6px; }
            svg.barcode { display: block; margin: 0 auto; width: 100%; height: ${selectedSize.labelHeight - 9}mm; }
          </style>
        </head>
        <body>
          <div class="sheet">${labelsHtml}</div>
          <script src="https://cdnjs.cloudflare.com/ajax/libs/jsbarcode/3.11.6/JsBarcode.all.min.js"></script>
          <script>
            document.querySelectorAll('.barcode').forEach(function (el) {
              try {
                JsBarcode(el, el.getAttribute('data-value'), { format: 'CODE128', height: 30, width: 1.2, fontSize: 8, margin: 2 });
              } catch (e) {}
            });
            window.onload = function () {
              setTimeout(function () { window.print(); window.close(); }, 300);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-100" onClose={close}>
        <TransitionChild
          as="div"
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
          className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity dark:bg-black/40"
        />
        <TransitionChild
          as={DialogPanel}
          enter="ease-out transform-gpu transition-transform duration-200"
          enterFrom="translate-x-full"
          enterTo="translate-x-0"
          leave="ease-in transform-gpu transition-transform duration-200"
          leaveFrom="translate-x-0"
          leaveTo="translate-x-full"
          className="dark:bg-dark-700 fixed top-0 right-0 flex h-full w-full max-w-md transform-gpu flex-col bg-white transition-transform duration-200"
        >
          <div className="bg-primary-600 dark:border-dark-500 flex items-center justify-between border-b border-gray-200 px-4 py-4 sm:px-5">
            <h3 className="dark:text-dark-50 flex items-center gap-2 text-lg font-semibold text-white">
              <PrinterIcon className="size-5" />
              Tyre Print — {totalLabels} label{totalLabels !== 1 ? "s" : ""}
            </h3>
            <Button
              onClick={close}
              variant="flat"
              isIcon
              className="size-6 rounded-full text-white"
            >
              <XMarkIcon className="size-4.5" />
            </Button>
          </div>

          <div className="hide-scrollbar grow space-y-4 overflow-y-auto px-4 py-4 sm:px-5">
            <div>
              <p className="dark:text-dark-100 mb-2 text-sm font-medium text-gray-700">
                Select Label Size
              </p>
              <div className="grid grid-cols-2 gap-2">
                {LABEL_SIZES.map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSizeId(size.id)}
                    className={`rounded-md border px-3 py-2 text-left text-sm ${
                      selectedSizeId === size.id
                        ? "border-primary-600 bg-primary-600 text-white"
                        : "dark:border-dark-450 border-gray-300"
                    }`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {items[0] && (
              <div>
                <p className="mb-1 text-xs text-gray-400">Preview</p>
                <div
                  className="dark:border-dark-450 flex items-center justify-center border border-dashed border-gray-300 p-2 text-center"
                  style={{
                    width: `${selectedSize.labelWidth * 3}px`,
                    height: `${selectedSize.labelHeight * 3}px`,
                  }}
                >
                  <div>
                    <div className="text-xs font-bold">
                      {items[0].item.tyreName}
                    </div>
                    <div className="text-[10px]">
                      {items[0].item.brand} {items[0].item.tyreSize} · ₹
                      {items[0].item.salesPrice}
                    </div>
                    <BarcodePreview
                      value={items[0].item.barcode}
                      height={30}
                      width={1.2}
                      fontSize={8}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="dark:border-dark-500 flex justify-end gap-3 border-t border-gray-200 px-4 py-4 sm:px-5">
            <Button type="button" onClick={close}>
              Cancel
            </Button>
            <Button
              type="button"
              color="primary"
              onClick={handlePrint}
              className="gap-2"
            >
              <PrinterIcon className="size-4" /> Print Now
            </Button>
          </div>
        </TransitionChild>
      </Dialog>
    </Transition>
  );
}
