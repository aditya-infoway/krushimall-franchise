// src/app/pages/tyre/tyre-sales/sales-register.tsx
import React, { useState, useMemo, useEffect, Fragment } from "react";
import type { SalesRegisterRow } from "./tyre";
import { useNavigate, useParams } from "react-router-dom";
import {
  XMarkIcon,
  CheckIcon,
  MagnifyingGlassIcon,
  ArrowLeftIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import { Input, Button } from "@/components/ui";
import { Listbox } from "@/components/shared/form/StyledListbox";
import { DatePicker } from "@/components/shared/form/Datepicker";
import { Combobox } from "@/components/shared/form/Combobox";
import emptyStateImage from "@/assets/notfound.png";
import { Country, State, City } from "country-state-city";
import apiHelper from "@/utils/apiHelper";
import { toast } from "sonner";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";

interface TyreSalesBillProps {
  onBack?: () => void;
  onSaved?: (row: SalesRegisterRow) => void;
}

interface VehicleOption {
  id: number;
  itemName: string;
  brandName: string;
  itemCode: string;
  shortName: string;
  hsnCode: string;
  taxSlab: string;
  tyreType: string;
  construction: string;
  tyreSize: string;
  tyreWidth: string;
  aspectRatio: string;
  rimDiameter: string;
  plyRating: string;
  loadIndex: string;
  speedRating: string;
  tyrePosition: string;
  treadPattern: string;
  vehicleVariant: string;
  warrantyMonths: number;
  warrantyKm: number;
  sellingPrice: number;
  barCode: string;
  status: string;
}

interface ItemRow {
  id: string;
  tyreItemId?: number;
  item: string;
  itemCode: string;
  shortName: string;
  hsnCode: string;
  taxSlab: string;
  tyreType: string;
  construction: string;
  tyreSize: string;
  tyreWidth: string;
  aspectRatio: string;
  rimDiameter: string;
  plyRating: string;
  loadIndex: string;
  speedRating: string;
  tyrePosition: string;
  treadPattern: string;
  vehicleVariant: string;
  warrantyMonths: string;
  warrantyKm: string;
  serialNo: string;
  qty: number;
  ratePer: string;
  gstPercent: string;
  amount: string;
  saved: boolean;
  outwardStatus: "Pending" | "Outward";
}

interface PartyOption {
  id: string;
  name: string;
  mobile: number;
  stateCode: string;
  openingBalance: number;
}

interface NewAccountData {
  accountName: string;
  mobile: string;
  country: string;
  countryCode: string;
  state: string;
  stateCode: string;
  district: string;
  city: string;
  address: string;
  panCard: string;
  aadharCard: string;
  group: string;
  openingBalance: string;
  drCr: string;
}

type TermsType = "Credit" | "Cash" | "Bank" | "Cash/Bank";
type PaymentMode = "NEFT" | "RTGS" | "IMPS" | "CHEQUE" | "UPI" | "CARD";

interface BankDetailsData {
  paymentMode: PaymentMode;
  chequeNo: string;
  chequeDate: string;
  clearDate: string;
  narration: string;
}

const emptyBankDetails: BankDetailsData = {
  paymentMode: "CHEQUE",
  chequeNo: "",
  chequeDate: "",
  clearDate: "",
  narration: "",
};

const paymentModeOptions: { label: string; value: PaymentMode }[] = [
  { label: "NEFT", value: "NEFT" },
  { label: "RTGS", value: "RTGS" },
  { label: "IMPS", value: "IMPS" },
  { label: "CHEQUE", value: "CHEQUE" },
  { label: "UPI", value: "UPI" },
  { label: "CARD", value: "CARD" },
];

const termsOptions = [
  { label: "Credit", value: "Credit" },
  { label: "Cash", value: "Cash" },
  { label: "Bank", value: "Bank" },
  { label: "Cash/Bank", value: "Cash/Bank" },
];

let rowIdSeq = 1;
const nextRowId = () => `row-${rowIdSeq++}`;

const emptyDraft = (): ItemRow => ({
  id: nextRowId(),
  tyreItemId: undefined,
  item: "",
  itemCode: "",
  shortName: "",
  hsnCode: "",
  taxSlab: "",
  tyreType: "",
  construction: "",
  tyreSize: "",
  tyreWidth: "",
  aspectRatio: "",
  rimDiameter: "",
  plyRating: "",
  loadIndex: "",
  speedRating: "",
  tyrePosition: "",
  treadPattern: "",
  vehicleVariant: "",
  warrantyMonths: "",
  warrantyKm: "",
  serialNo: "",
  qty: 0,
  ratePer: "",
  gstPercent: "",
  amount: "",
  saved: false,
  outwardStatus: "Pending",
});

const emptyAccount: NewAccountData = {
  accountName: "",
  mobile: "",
  country: "",
  countryCode: "",
  state: "",
  stateCode: "",
  district: "",
  city: "",
  address: "",
  panCard: "",
  aadharCard: "",
  group: "",
  openingBalance: "",
  drCr: "",
};

const SideDrawer: React.FC<{
  show: boolean;
  onClose: () => void;
  title: string;
  widthClass?: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
}> = ({ show, onClose, title, widthClass = "max-w-2xl", footer, children }) => (
  <Transition appear show={show} as={Fragment}>
    <Dialog as="div" className="relative z-[100]" onClose={onClose}>
      <TransitionChild
        as={Fragment}
        enter="ease-out duration-300"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="ease-in duration-200"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur transition-opacity dark:bg-black/40" />
      </TransitionChild>

      <TransitionChild
        as={Fragment}
        enter="ease-out transform-gpu transition-transform duration-200"
        enterFrom="translate-x-full"
        enterTo="translate-x-0"
        leave="ease-in transform-gpu transition-transform duration-200"
        leaveFrom="translate-x-0"
        leaveTo="translate-x-full"
      >
        <DialogPanel
          className={`dark:bg-dark-700 fixed top-0 right-0 flex h-full w-full ${widthClass} transform-gpu flex-col bg-white shadow-2xl transition-transform duration-200`}
        >
          <div className="bg-primary-600 dark:bg-primary-700 flex items-center justify-between px-5 py-4">
            <h2 className="text-lg font-semibold text-white">{title}</h2>
            <Button
              onClick={onClose}
              variant="flat"
              isIcon
              className="size-8 rounded-full text-white hover:bg-white/10 hover:text-white focus:bg-white/10 active:bg-white/20"
              type="button"
            >
              <XMarkIcon className="size-5" />
            </Button>
          </div>

          <div className="grow overflow-y-auto p-5">{children}</div>

          {footer && (
            <div className="dark:border-dark-500 flex items-center justify-end gap-3 border-t border-gray-200 p-5">
              {footer}
            </div>
          )}
        </DialogPanel>
      </TransitionChild>
    </Dialog>
  </Transition>
);

const TyreSalesBill: React.FC<TyreSalesBillProps> = ({ onBack }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  // Top fields (exact layout: Date, Party Name, Invoice No / Narration, Barcode)
  const [date, setDate] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
      2,
      "0",
    )}-${String(today.getDate()).padStart(2, "0")}`;
  });
  const [partyId, setPartyId] = useState("");
  const [parties, setParties] = useState<PartyOption[]>([]);
  const [salesBillNo, setSalesBillNo] = useState("");
  const [narration, setNarration] = useState("");
  const [barcode, setBarcode] = useState("");

  // Terms & Payment
  const [terms, setTerms] = useState<TermsType>("Credit");
  const [dueDate, setDueDate] = useState("");
  const [cashAccount, setCashAccount] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [cashAmountInput, setCashAmountInput] = useState("");
  const [bankAmountInput, setBankAmountInput] = useState("");
  const [cashAccounts, setCashAccounts] = useState<any[]>([]);
  const [bankAccounts, setBankAccounts] = useState<any[]>([]);
  const [bankDetails, setBankDetails] =
    useState<BankDetailsData>(emptyBankDetails);

  // Items & Charges
  const [rows, setRows] = useState<ItemRow[]>([]);
  const [draft, setDraft] = useState<ItemRow>(emptyDraft());
  const [vehicleModalOpen, setVehicleModalOpen] = useState(false);
  const [vehicleSearch, setVehicleSearch] = useState("");
  const [vehicleOptions, setVehicleOptions] = useState<VehicleOption[]>([]);
  const [otherCharge, setOtherCharge] = useState("");
  const [discount, setDiscount] = useState("");
  const [stock, setStock] = useState<
    { tyreItemId: number; serialNo: string; availableQty: number }[]
  >([]);
  const [maxQty, setMaxQty] = useState(0);

  useEffect(() => {
    if (!vehicleModalOpen) return;
    apiHelper
      .get(`/franchises/tyre-sales/available-stock?saleId=${id || ""}`)
      .then((res: any) => setStock(Array.isArray(res.data) ? res.data : []))
      .catch(() => toast.error("Failed to load stock"));
  }, [vehicleModalOpen, id]);
  // Account modal
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [accountForm, setAccountForm] = useState<NewAccountData>(emptyAccount);
  const [accountTouched, setAccountTouched] = useState(false);
  const [accountErrors, setAccountErrors] = useState<
    Partial<Record<keyof NewAccountData, string>>
  >({});
  const [company, setCompany] = useState<any>(null);

  const companyId = Number(localStorage.getItem("companyId"));
  const financialYearId = Number(localStorage.getItem("financialYearId"));

  const updateBankDetails = (key: keyof BankDetailsData, value: string) =>
    setBankDetails((b) => ({ ...b, [key]: value }));

  const isCreditorGroup =
    accountForm.group === "Sundry Debtors" ||
    accountForm.group === "Sundry Debtor (internal)";

  const groupOptions = [
    { label: "Customer", value: "Customer" },
    { label: "Sundry Debtors", value: "Sundry Debtors" },
    { label: "Sundry Debtor (internal)", value: "Sundry Debtor (internal)" },
  ];

  const drCrOptions = [
    { label: "Dr", value: "Dr" },
    { label: "Cr", value: "Cr" },
  ];

  const countryOptions = useMemo(
    () =>
      Country.getAllCountries().map((c) => ({
        value: c.isoCode,
        label: c.name,
      })),
    [],
  );

  const stateOptions = useMemo(() => {
    if (!accountForm.countryCode) return [];
    return State.getStatesOfCountry(accountForm.countryCode).map((s) => ({
      value: s.isoCode,
      label: s.name,
    }));
  }, [accountForm.countryCode]);

  const cityOptions = useMemo(() => {
    if (!accountForm.countryCode || !accountForm.stateCode) return [];
    return City.getCitiesOfState(
      accountForm.countryCode,
      accountForm.stateCode,
    ).map((c) => ({
      value: c.name,
      label: c.name,
    }));
  }, [accountForm.countryCode, accountForm.stateCode]);

  const districtOptions = cityOptions;

  const formatLocalDate = (date: Date | null): string => {
    if (!date) return "";
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const parseLocalDate = (dateStr: string): Date | undefined => {
    if (!dateStr) return undefined;
    return new Date(dateStr + "T00:00:00");
  };

  // Calculations
  const totalQuantity = rows.reduce((sum, r) => sum + Number(r.qty || 0), 0);
  const totalValue = rows.reduce(
    (sum, r) => sum + Number(r.ratePer) * Number(r.qty || 1),
    0,
  );

  const totalGST = rows.reduce((sum, r) => {
    const lineTotal = Number(r.ratePer) * Number(r.qty || 1);
    return sum + (lineTotal * Number(r.gstPercent || 0)) / 100;
  }, 0);
  const selectedParty = parties.find((p) => String(p.id) === String(partyId));
  const isSameState = company?.stateCode === selectedParty?.stateCode;

  const gstAmount = Number(totalGST.toFixed(2));
  const cgst =
    selectedParty && isSameState ? Number((gstAmount / 2).toFixed(2)) : 0;
  const sgst =
    selectedParty && isSameState ? Number((gstAmount - cgst).toFixed(2)) : 0;
  const igst = selectedParty && !isSameState ? gstAmount : 0;
  const otherNum = Number(otherCharge) || 0;
  const discountNum = Number(discount) || 0;

  const newTaxableValue = totalValue + otherNum;
  const grandTotal = Math.max(
    0,
    Number((newTaxableValue + totalGST - discountNum).toFixed(2)),
  );

  // Payment split
  const cashAmtNum =
    terms === "Cash"
      ? grandTotal
      : terms === "Cash/Bank"
        ? Number(cashAmountInput) || 0
        : 0;
  const bankAmtNum =
    terms === "Bank"
      ? grandTotal
      : terms === "Cash/Bank"
        ? Number(bankAmountInput) || 0
        : 0;
  const pendingAmtNum = Math.max(
    0,
    Number((grandTotal - cashAmtNum - bankAmtNum).toFixed(2)),
  );

  const getCompany = async () => {
    try {
      const res = await apiHelper.get("/company");
      const companies = Array.isArray(res.data?.data)
        ? res.data.data
        : Array.isArray(res.data)
          ? res.data
          : [];
      const selectedCompany = companies.find(
        (item: any) => Number(item.id) === Number(companyId),
      );
      if (selectedCompany) setCompany(selectedCompany);
    } catch (error) {
      console.error(error);
    }
  };

  const getAccounts = async () => {
    try {
      const res = await apiHelper.get("/franchises/accounts");
      const accounts = res.data || [];
      setCashAccounts(
        accounts.filter(
          (acc: any) =>
            acc.group === "Cash-in-Hand" || acc.group === "Cash Account",
        ),
      );
      setBankAccounts(
        accounts.filter(
          (acc: any) =>
            acc.group === "Bank Accounts" || acc.group === "Bank Account",
        ),
      );
    } catch (error) {
      console.error(error);
    }
  };

  const getParties = async () => {
    try {
      const res = await apiHelper.get("/franchises/accounts");
      const accounts = Array.isArray(res.data) ? res.data : [];
      const list = accounts
        .filter(
          (acc: any) =>
            acc.group === "Customer" ||
            acc.group === "Sundry Debtors" ||
            acc.group === "Sundry Debtor (internal)",
        )
        .map((acc: any) => ({
          id: String(acc.id),
          name: acc.accountName,
          mobile: acc.mobile,
          stateCode: acc.stateCode,
          openingBalance: Number(acc.openingBalance) || 0,
        }));
      setParties(list);
    } catch (error) {
      console.error(error);
    }
  };

  const getTyreItems = async () => {
    try {
      const res = await apiHelper.get("/franchises/tyre-items/active");
      const items = (res.data || []).filter(
        (item: any) => String(item.status).toUpperCase() === "ACTIVE",
      );
      setVehicleOptions(
        items.map((item: any) => ({
          id: item.id,
          itemName: item.tyreName,
          brandName: item.tyreBrand?.brandName || "",
          itemCode: item.itemCode,
          shortName: item.shortName || "",
          hsnCode: item.hsnCode || "",
          taxSlab: item.taxSlab != null ? String(item.taxSlab) : "0",
          tyreType: item.tyreType || "",
          construction: item.construction || "",
          tyreSize: item.tyreSize || "",
          tyreWidth: item.tyreWidth || "",
          aspectRatio: item.aspectRatio || "",
          rimDiameter: item.rimDiameter || "",
          plyRating: item.plyRating || "",
          loadIndex: item.loadIndex || "",
          speedRating: item.speedRating || "",
          barCode: item.barCode || "",
          tyrePosition: item.tyrePosition || "",
          treadPattern: item.treadPattern || "",
          vehicleVariant: item.vehicleVariant || "",
          warrantyMonths: item.warrantyMonths || 0,
          warrantyKm: item.warrantyKm || 0,
          sellingPrice: Number(item.salesPrice) || 0,
          status: item.status,
        })),
      );
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAccounts();
    getCompany();
    const load = async () => {
      await getParties();
      await getTyreItems();
      if (isEdit) {
        await getSale(id!);
      }
    };
    load();
  }, [id]);
  useEffect(() => {
    if (isEdit || !companyId || !financialYearId) return;

    apiHelper
      .get(
        `/franchises/tyre-sales/bill-no?companyId=${companyId}&financialYearId=${financialYearId}`,
      )
      .then((res: any) => setSalesBillNo(res.billNo || ""))
      .catch(() => toast.error("Failed to generate Invoice No"));
  }, [isEdit, companyId, financialYearId]);
  const getSale = async (id: string) => {
    try {
      const res = await apiHelper.get(`/franchises/tyre-sales/${id}`);
      const sale = res.data;
      setPartyId(String(sale.accountId || ""));
      setSalesBillNo(sale.salesBillNo || "");
      setDueDate(sale.dueDate ? sale.dueDate.split("T")[0] : "");
      setTerms(sale.terms || "Credit");
      setBankAccount(String(sale.bankAccountId || ""));
      setCashAccount(String(sale.cashAccountId || ""));
      setCashAmountInput(String(sale.cashAmount ?? ""));
      setBankAmountInput(String(sale.bankAmount ?? ""));
      setBankDetails({
        paymentMode: sale.paymentMode || "CHEQUE",
        chequeNo: sale.chequeNo || "",
        chequeDate: sale.chequeDate ? sale.chequeDate.split("T")[0] : "",
        clearDate: sale.clearDate ? sale.clearDate.split("T")[0] : "",
        narration: sale.bankNarration || "",
      });
      setNarration(sale.narration || "");
      setBarcode(sale.barcode || "");
      setOtherCharge(String(sale.otherCharge ?? ""));
      setDiscount(String(sale.discount ?? ""));

      setRows(
        (sale.items || []).map((item: any) => ({
          id: String(item.id),
          tyreItemId: item.tyreItemId ?? undefined,
          item: item.itemName || "",
          itemCode: item.itemCode || "",
          shortName: item.shortName || "",
          hsnCode: item.hsnCode || "",
          taxSlab: item.taxSlab || "",
          tyreType: item.tyreType || "",
          construction: item.construction || "",
          tyreSize: item.tyreSize || "",
          tyreWidth: item.tyreWidth || "",
          aspectRatio: item.aspectRatio || "",
          rimDiameter: item.rimDiameter || "",
          plyRating: item.plyRating || "",
          loadIndex: item.loadIndex || "",
          speedRating: item.speedRating || "",
          tyrePosition: item.tyrePosition || "",
          treadPattern: item.treadPattern || "",
          vehicleVariant: item.vehicleVariant || "",
          warrantyMonths:
            item.warrantyMonths != null ? String(item.warrantyMonths) : "",
          warrantyKm: item.warrantyKm != null ? String(item.warrantyKm) : "",
          serialNo: item.serialNo || "",
          qty: item.qty,
          ratePer: String(item.ratePer),
          gstPercent: String(item.gstPercent),
          amount: String(item.amount),
          saved: true,
          outwardStatus: item.status || "Pending",
        })),
      );
    } catch (err) {
      console.error("Failed to fetch tyre sale:", err);
    }
  };

  const partyOptions = parties.map((p) => ({
    label: p.name,
    mobile: p.mobile,
    openingBalance: p.openingBalance,
    displayName: `${p.name} (${p.mobile})`,
    value: p.id,
  }));

  const fmt = (n: number) =>
    n.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const updateDraft = (key: keyof ItemRow, value: string | number) =>
    setDraft((d) => {
      const next = { ...d, [key]: value };
      if (key === "qty" || key === "ratePer" || key === "gstPercent") {
        const taxable = Number(next.ratePer || 0) * Number(next.qty || 0);
        const gst = (taxable * Number(next.gstPercent || 0)) / 100;
        next.amount = next.qty
          ? String(Number((taxable + gst).toFixed(2)))
          : "";
      }
      return next;
    });

  // Har serial ki alag row
  const stockList = stock.flatMap((s) => {
    const v = vehicleOptions.find((o) => o.id === s.tyreItemId);
    const used = rows.some(
      (r) => r.tyreItemId === s.tyreItemId && r.serialNo === s.serialNo,
    );
    if (!v || used) return [];

    const text = `${v.itemName} ${v.brandName} ${v.itemCode} ${v.barCode} ${v.tyreType} ${v.construction} ${v.tyreSize} ${v.rimDiameter} ${s.serialNo}`;

    return text.toLowerCase().includes(vehicleSearch.trim().toLowerCase())
      ? [{ v, ...s }]
      : [];
  });

  const handleVehicleSelect = (
    v: VehicleOption,
    serialNo: string,
    availableQty: number,
  ) => {
    setMaxQty(availableQty);
    setDraft({
      ...emptyDraft(),
      tyreItemId: v.id,
      item: v.itemName,
      itemCode: v.itemCode,
      shortName: v.shortName,
      hsnCode: v.hsnCode,
      taxSlab: v.taxSlab,
      tyreType: v.tyreType,
      construction: v.construction,
      tyreSize: v.tyreSize,
      tyreWidth: v.tyreWidth,
      aspectRatio: v.aspectRatio,
      rimDiameter: v.rimDiameter,
      plyRating: v.plyRating,
      loadIndex: v.loadIndex,
      speedRating: v.speedRating,
      tyrePosition: v.tyrePosition,
      treadPattern: v.treadPattern,
      vehicleVariant: v.vehicleVariant,
      warrantyMonths: String(v.warrantyMonths || ""),
      warrantyKm: String(v.warrantyKm || ""),
      serialNo,
      qty: 1,
      ratePer: String(v.sellingPrice),
      gstPercent: String(Number(v.taxSlab)),
      amount: String(
        Number((v.sellingPrice * (1 + Number(v.taxSlab) / 100)).toFixed(2)),
      ),
    });
    setVehicleModalOpen(false);
    setVehicleSearch("");
  };
  const handleBarcodeScan = async () => {
    const code = barcode.trim();
    if (!code) return;

    const v = vehicleOptions.find(
      (o) => o.barCode.toLowerCase() === code.toLowerCase(),
    );
    if (!v) {
      toast.error(`No tyre item found for barcode ${code}`);
      return;
    }

    try {
      const res: any = await apiHelper.get(
        `/franchises/tyre-sales/available-stock?saleId=${id || ""}`,
      );
      const available = (Array.isArray(res.data) ? res.data : []).filter(
        (s: any) =>
          s.tyreItemId === v.id &&
          !rows.some((r) => r.tyreItemId === v.id && r.serialNo === s.serialNo),
      );

      if (available.length === 0) {
        toast.warning(`No stock available for ${v.itemName}`);
      } else if (available.length === 1) {
        handleVehicleSelect(
          v,
          available[0].serialNo,
          available[0].availableQty,
        );
      } else {
        // Several serial numbers: let the user pick one
        setVehicleSearch(v.barCode);
        setVehicleModalOpen(true);
      }
      setBarcode("");
    } catch {
      toast.error("Failed to load stock");
    }
  };
  useEffect(() => {
    const code = barcode.trim().toLowerCase();
    if (!vehicleOptions.some((o) => code && o.barCode.toLowerCase() === code))
      return;

    const timer = setTimeout(handleBarcodeScan, 400);
    return () => clearTimeout(timer);
  }, [barcode, vehicleOptions]);

  const saveDraftRow = () => {
    if (!draft.item.trim()) {
      toast.warning("Please select or enter a Tyre Name");
      return;
    }
    if (!draft.itemCode.trim()) {
      toast.warning("Please enter Item Code");
      return;
    }
    const serial = draft.serialNo?.trim();
    if (!serial) {
      toast.warning("Please enter Serial No");
      return;
    }
    const serialExists = rows.some(
      (r) => r.serialNo.trim().toLowerCase() === serial.toLowerCase(),
    );
    if (serialExists) {
      toast.warning(`Serial No "${serial}" is already added in this sales`);
      return;
    }
    if (!draft.qty || draft.qty < 1) {
      toast.warning("Please enter a valid Quantity (minimum 1)");
      return;
    }
    if (!draft.ratePer.trim()) {
      toast.warning("Please enter Rate Per");
      return;
    }
    if (!draft.gstPercent.trim()) {
      toast.warning("Please enter GST %");
      return;
    }
    if (!draft.amount.trim()) {
      toast.warning("Please enter Amount");
      return;
    }
    if (maxQty && draft.qty > maxQty) {
      toast.warning(`Only ${maxQty} qty available`);
      return;
    }
    setRows((r) => [...r, { ...draft, serialNo: serial, saved: true }]);
    setDraft(emptyDraft());
    toast.success("Item added successfully!");
  };

  const removeRow = (id: string) =>
    setRows((r) => r.filter((row) => row.id !== id));

  const updateAccountForm = (key: keyof NewAccountData, value: string) =>
    setAccountForm((f) => ({ ...f, [key]: value }));

  const getAccountError = (field: keyof NewAccountData) => {
    if (!accountTouched) return "";
    switch (field) {
      case "accountName":
        return !accountForm.accountName.trim()
          ? "Account Name is required"
          : "";
      case "group":
        return !accountForm.group ? "Group is required" : "";
      case "openingBalance":
        return isCreditorGroup && !accountForm.openingBalance.trim()
          ? "Opening Balance is required"
          : "";
      case "drCr":
        return isCreditorGroup && !accountForm.drCr
          ? "Dr / Cr is required"
          : "";
      case "mobile":
        if (!accountForm.mobile.trim()) return "Mobile is required";
        if (!/^[0-9]{10}$/.test(accountForm.mobile))
          return "Mobile must be 10 digits";
        return "";
      case "countryCode":
        return !accountForm.countryCode ? "Country is required" : "";
      case "stateCode":
        return !accountForm.stateCode ? "State is required" : "";
      case "district":
        return !accountForm.district ? "District is required" : "";
      case "city":
        return !accountForm.city ? "City is required" : "";
      case "address":
        return !accountForm.address.trim() ? "Address is required" : "";
      default:
        return "";
    }
  };

  const validateField = (field: keyof NewAccountData, value: string) => {
    let error = "";
    const v = value.trim();
    switch (field) {
      case "panCard":
        if (v && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(v.toUpperCase())) {
          error = "Enter a valid PAN Card number (e.g. ABCDE1234F)";
        }
        break;
      case "aadharCard":
        if (v && !/^\d{12}$/.test(v)) {
          error = "Enter a valid 12-digit Aadhar Card number";
        }
        break;
    }
    setAccountErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleCreateAccount = async () => {
    try {
      const required: (keyof NewAccountData)[] = [
        "accountName",
        "mobile",
        "countryCode",
        "stateCode",
        "district",
        "city",
        "address",
        "group",
      ];
      const missing = required.filter((k) => !String(accountForm[k]).trim());
      if (isCreditorGroup) {
        if (!accountForm.openingBalance.trim()) missing.push("openingBalance");
        if (!accountForm.drCr.trim()) missing.push("drCr");
      }
      setAccountTouched(true);

      let hasFormatError = false;
      const newErrors: any = {};
      const pan = accountForm.panCard.trim().toUpperCase();
      if (pan && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan)) {
        newErrors.panCard = "Enter a valid PAN Card number (e.g. ABCDE1234F)";
        hasFormatError = true;
      }
      const aadhar = accountForm.aadharCard.trim();
      if (aadhar && !/^\d{12}$/.test(aadhar)) {
        newErrors.aadharCard = "Enter a valid 12-digit Aadhar Card number";
        hasFormatError = true;
      }
      if (Object.keys(newErrors).length > 0) {
        setAccountErrors((prev) => ({ ...prev, ...newErrors }));
      }
      if (missing.length > 0 || hasFormatError) return;

      const res = await apiHelper.post("/franchises/accounts", {
        accountName: accountForm.accountName,
        printName: accountForm.accountName,
        mobile: accountForm.mobile,
        country: accountForm.country,
        countryCode: accountForm.countryCode,
        state: accountForm.state,
        stateCode: accountForm.stateCode,
        district: accountForm.district,
        city: accountForm.city,
        address1: accountForm.address,
        panCard: pan || null,
        aadharNo: aadhar || null,
        group: accountForm.group,
        openingBalance: isCreditorGroup
          ? Number(accountForm.openingBalance)
          : 0,
        drCr:
          accountForm.group === "Customer"
            ? "Dr"
            : isCreditorGroup
              ? accountForm.drCr
              : null,
      });

      const account = res.data;
      if (!account?.id) {
        toast.error("Failed to create account. Invalid response.");
        return;
      }
      const newParty = {
        id: account.id,
        name: account.accountName,
        mobile: Number(accountForm.mobile),
        stateCode: accountForm.stateCode,
        openingBalance: isCreditorGroup
          ? Number(accountForm.openingBalance)
          : 0,
      };
      setParties((prev) => [...prev, newParty]);
      setPartyId(account.id);
      toast.success("Account created successfully!");
      setAccountModalOpen(false);
      setAccountForm(emptyAccount);
      setAccountTouched(false);
      setAccountErrors({});
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to create account");
    }
  };

  const handleSave = async () => {
    if (!companyId || !financialYearId) {
      toast.error("Company or financial year is not selected");
      return;
    }
    if (!salesBillNo.trim()) {
      toast.error("Invoice No is required");
      return;
    }
    if (!partyId) {
      toast.error("Please select Party Name");
      return;
    }
    if (rows.length === 0) {
      toast.error("Please add at least one tyre item");
      return;
    }
    if ((terms === "Cash" || terms === "Cash/Bank") && !cashAccount) {
      toast.error("Please select Cash Account");
      return;
    }
    if ((terms === "Bank" || terms === "Cash/Bank") && !bankAccount) {
      toast.error("Please select Bank Account");
      return;
    }

    try {
      const payload = {
        companyId,
        financialYearId,
        accountId: partyId,
        salesDate: date,
        salesBillNo,
        dueDate,
        terms,
        narration,
        barcode,
        bankAccountId: bankAccount,
        cashAccountId: cashAccount,
        cashAmount: cashAmtNum,
        bankAmount: bankAmtNum,
        pendingAmount: pendingAmtNum,
        paymentMode: bankDetails.paymentMode,
        chequeNo: bankDetails.chequeNo,
        chequeDate: bankDetails.chequeDate,
        clearDate: bankDetails.clearDate,
        bankNarration: bankDetails.narration,
        otherCharge,
        discount,
        totalQty: totalQuantity,
        totalAmount: totalValue,
        grandTotal,
        cgst,
        sgst,
        igst,
        items: rows.map((r) => ({
          tyreItemId: r.tyreItemId,
          itemName: r.item,
          itemCode: r.itemCode,
          shortName: r.shortName,
          hsnCode: r.hsnCode,
          taxSlab: r.taxSlab,
          tyreType: r.tyreType,
          construction: r.construction,
          tyreSize: r.tyreSize,
          tyreWidth: r.tyreWidth,
          aspectRatio: r.aspectRatio,
          rimDiameter: r.rimDiameter,
          plyRating: r.plyRating,
          loadIndex: r.loadIndex,
          speedRating: r.speedRating,
          tyrePosition: r.tyrePosition,
          treadPattern: r.treadPattern,
          vehicleVariant: r.vehicleVariant,
          warrantyMonths: r.warrantyMonths ? Number(r.warrantyMonths) : null,
          warrantyKm: r.warrantyKm ? Number(r.warrantyKm) : null,
          serialNo: r.serialNo || null,
          qty: Number(r.qty),
          ratePer: Number(r.ratePer),
          gstPercent: Number(r.gstPercent),
          amount: Number(r.amount),
        })),
      };

      if (isEdit) {
        await apiHelper.put(`/franchises/tyre-sales/${id}`, payload);
        toast.success("Tyre Sales Updated Successfully");
      } else {
        await apiHelper.post("/franchises/tyre-sales", payload);
        toast.success("Tyre Sales Saved Successfully");
      }

      navigate("/tyre/tyre-sales");
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to save sale");
    }
  };

  const handleBack = () => {
    if (onBack) onBack();
    else navigate("/tyre/tyre-sales");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white shadow-sm dark:bg-gray-800">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-3 border-b border-gray-200 px-4 py-3 sm:flex-row sm:items-center sm:px-6 sm:py-4 dark:border-gray-700">
          <h1 className="text-lg font-bold text-blue-600 underline sm:text-xl dark:text-blue-400">
            Sales Bill
          </h1>
          <button
            onClick={handleBack}
            className="bg-primary-500 hover:bg-primary-600 inline-flex w-full cursor-pointer items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors sm:w-auto sm:px-5"
          >
            <ArrowLeftIcon className="mr-1.5 size-4" />
            Back
          </button>
        </div>

        {/* TOP SECTION: Date, Party Name, Invoice No / Narration, Barcode */}
        <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:gap-4 sm:p-4 md:px-6 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Date
            </label>
            <DatePicker
              placeholder="Select Date"
              options={{ disableMobile: true }}
              value={date ? [new Date(date)] : []}
              onChange={(selectedDates: Date[]) => {
                if (selectedDates && selectedDates[0]) {
                  const selectedDate = selectedDates[0];
                  setDate(
                    `${selectedDate.getFullYear()}-${String(
                      selectedDate.getMonth() + 1,
                    ).padStart(2, "0")}-${String(
                      selectedDate.getDate(),
                    ).padStart(2, "0")}`,
                  );
                }
              }}
              className="w-full"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Party Name
            </label>
            <div className="flex w-full gap-2">
              <div className="min-w-0 flex-1">
                <Combobox
                  data={partyOptions}
                  value={partyOptions.find((x) => x.value === partyId) || null}
                  onChange={(val: any) => setPartyId(val.value)}
                  displayField="displayName"
                  searchFields={["displayName", "mobile"]}
                  columns={[
                    { header: "Party", field: "displayName", width: "3fr" },
                    {
                      header: "OpeningBalance",
                      field: "openingBalance",
                      width: "1fr",
                    },
                  ]}
                  placeholder="Select party"
                />
              </div>
              <button
                type="button"
                onClick={() => setAccountModalOpen(true)}
                className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-lg border border-gray-300 text-xl text-blue-600 hover:bg-gray-50 dark:border-gray-600 dark:text-blue-400 dark:hover:bg-gray-700"
              >
                +
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Invoice No.
            </label>
            <Input
              placeholder="Auto generated"
              value={salesBillNo}
              readOnly
              className="w-full"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Narration
            </label>
            <Input
              placeholder="Enter Narration"
              value={narration}
              onChange={(e) => setNarration(e.target.value)}
              className="w-full"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Barcode
            </label>
            <Input
              placeholder="Scan barcode and press Enter"
              value={barcode}
              onChange={(e) => setBarcode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleBarcodeScan();
                }
              }}
              className="w-full"
            />
          </div>
        </div>

        {/* ITEM TABLE - No ITEM TYPE column */}
        <div className="px-3 pb-3 sm:px-4 sm:pb-4 md:px-6">
          {/* Mobile quick add */}
          <div className="mb-3 rounded-lg border border-gray-300 bg-white p-3 md:hidden dark:border-gray-600 dark:bg-gray-800">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <button
                  type="button"
                  onClick={() => setVehicleModalOpen(true)}
                  className="border-primary-600 bg-primary-600 hover:bg-primary-700 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border text-sm font-semibold text-white transition"
                >
                  <PlusIcon className="h-5 w-5" />
                  Add Item
                </button>
              </div>
              <div className="col-span-2">
                <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                  Item Name
                </label>
                <Input
                  placeholder="Enter Item Name"
                  value={draft.item}
                  onChange={(e) => updateDraft("item", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                  Item Code
                </label>
                <Input
                  placeholder="Enter Code"
                  value={draft.itemCode}
                  readOnly
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                  Tyre Size
                </label>
                <Input
                  placeholder="Tyre Size"
                  value={draft.tyreSize}
                  onChange={(e) => updateDraft("tyreSize", e.target.value)}
                />
              </div>
              <div className="col-span-2">
                <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                  Serial No
                </label>
                <Input
                  placeholder="Enter Serial No"
                  value={draft.serialNo}
                  onChange={(e) => updateDraft("serialNo", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                  Qty
                </label>
                <Input
                  type="number"
                  min={1}
                  placeholder="Qty"
                  value={draft.qty || ""}
                  readOnly
                  onChange={(e) => updateDraft("qty", Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                  Rate Per
                </label>
                <Input
                  placeholder="Rate"
                  value={draft.ratePer}
                  onChange={(e) => updateDraft("ratePer", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                  GST %
                </label>
                <Input
                  placeholder="GST"
                  value={draft.gstPercent}
                  onChange={(e) => updateDraft("gstPercent", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                  Amount
                </label>
                <Input
                  placeholder="Amount"
                  value={draft.amount}
                  onChange={(e) => updateDraft("amount", e.target.value)}
                />
              </div>
              <div className="col-span-2">
                <button
                  type="button"
                  onClick={saveDraftRow}
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-green-600 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <CheckIcon className="h-5 w-5" />
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="overflow-x-auto rounded border border-gray-200 dark:border-gray-700">
            <div className="max-h-96 overflow-y-auto md:h-96 md:max-h-none">
              <table className="w-full border-collapse text-sm">
                <thead className="sticky top-0 z-10 bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="min-w-24 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                      ITEM
                    </th>
                    <th className="min-w-45 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                      ITEM NAME
                    </th>
                    <th className="min-w-35 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                      ITEM CODE
                    </th>
                    <th className="min-w-35 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                      TYRE SIZE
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
                    <th className="min-w-20 border border-gray-500 px-3 py-2.5 text-center text-xs font-semibold text-gray-700 dark:border-gray-500 dark:text-gray-300">
                      ACTION
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {/* Draft row - desktop */}
                  <tr className="sticky top-9 z-10 hidden md:table-row">
                    <td className="border border-gray-500 px-2 py-1.5 text-center dark:border-gray-500">
                      <button
                        type="button"
                        onClick={() => setVehicleModalOpen(true)}
                        className="border-primary-600 bg-primary-600 hover:bg-primary-700 inline-flex h-8 w-full cursor-pointer items-center justify-center gap-1 rounded-lg border px-2 text-xs font-semibold text-white transition"
                      >
                        <PlusIcon className="h-4 w-4" /> Add
                      </button>
                    </td>
                    <td className="border border-gray-500 px-2 py-1.5 dark:border-gray-500">
                      <Input
                        placeholder="Enter Item Name"
                        value={draft.item}
                        onChange={(e) => updateDraft("item", e.target.value)}
                        className="w-full rounded border border-gray-300 px-2 py-1 text-sm outline-none dark:border-gray-600 dark:bg-gray-800"
                      />
                    </td>
                    <td className="border border-gray-500 px-2 py-1.5 dark:border-gray-500">
                      <Input
                        placeholder="Item Code"
                        value={draft.itemCode}
                        readOnly
                        className="w-full rounded border border-gray-300 px-2 py-1 text-sm outline-none dark:border-gray-600 dark:bg-gray-800"
                      />
                    </td>
                    <td className="border border-gray-500 px-2 py-1.5 dark:border-gray-500">
                      <Input
                        placeholder="Tyre Size"
                        value={draft.tyreSize}
                        onChange={(e) =>
                          updateDraft("tyreSize", e.target.value)
                        }
                        className="w-full rounded border border-gray-300 px-2 py-1 text-sm outline-none dark:border-gray-600 dark:bg-gray-800"
                      />
                    </td>
                    <td className="border border-gray-500 px-2 py-1.5 dark:border-gray-500">
                      <Input
                        placeholder="Serial No"
                        value={draft.serialNo}
                        onChange={(e) =>
                          updateDraft("serialNo", e.target.value)
                        }
                        className="w-full rounded border border-gray-300 px-2 py-1 text-sm outline-none dark:border-gray-600 dark:bg-gray-800"
                      />
                    </td>
                    <td className="border border-gray-500 px-2 py-1.5 dark:border-gray-500">
                      <Input
                        type="number"
                        min={1}
                        placeholder="Qty"
                        value={draft.qty || ""}
                        readOnly
                        onChange={(e) =>
                          updateDraft("qty", Number(e.target.value))
                        }
                        className="w-20 rounded border border-gray-300 px-2 py-1 text-sm outline-none dark:border-gray-600 dark:bg-gray-800"
                      />
                    </td>
                    <td className="border border-gray-500 px-2 py-1.5 dark:border-gray-500">
                      <Input
                        placeholder="Rate"
                        value={draft.ratePer}
                        onChange={(e) => updateDraft("ratePer", e.target.value)}
                        className="w-full rounded border border-gray-300 px-2 py-1 text-sm outline-none dark:border-gray-600 dark:bg-gray-800"
                      />
                    </td>
                    <td className="border border-gray-500 px-2 py-1.5 dark:border-gray-500">
                      <Input
                        placeholder="GST %"
                        value={draft.gstPercent}
                        onChange={(e) =>
                          updateDraft("gstPercent", e.target.value)
                        }
                        className="w-full rounded border border-gray-300 px-2 py-1 text-sm outline-none dark:border-gray-600 dark:bg-gray-800"
                      />
                    </td>
                    <td className="border border-gray-500 px-2 py-1.5 dark:border-gray-500">
                      <Input
                        placeholder="Amount"
                        value={draft.amount}
                        onChange={(e) => updateDraft("amount", e.target.value)}
                        className="w-full rounded border border-gray-300 px-2 py-1 text-sm outline-none dark:border-gray-600 dark:bg-gray-800"
                      />
                    </td>
                    <td className="border border-gray-500 px-2 py-1.5 text-center dark:border-gray-500">
                      <button
                        onClick={saveDraftRow}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-green-600 text-white hover:bg-green-700"
                      >
                        <CheckIcon className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>

                  {/* Saved rows */}
                  {rows.map((r, index) => (
                    <tr
                      key={r.id}
                      className={`border-t border-gray-200 dark:border-gray-700 ${
                        index % 2 === 0
                          ? "bg-white dark:bg-gray-800/50"
                          : "bg-gray-50 dark:bg-gray-700/30"
                      }`}
                    >
                      <td className="border border-gray-500 px-3 py-2.5 text-center font-medium text-gray-500 dark:border-gray-500 dark:text-gray-400">
                        {index + 1}
                      </td>
                      <td className="border border-gray-500 px-3 py-2.5 font-medium whitespace-nowrap text-gray-900 dark:border-gray-500 dark:text-gray-200">
                        {r.item}
                      </td>
                      <td className="border border-gray-500 px-3 py-2.5 whitespace-nowrap text-gray-700 dark:border-gray-500 dark:text-gray-300">
                        {r.itemCode}
                      </td>
                      <td className="border border-gray-500 px-3 py-2.5 font-mono whitespace-nowrap text-gray-700 dark:border-gray-500 dark:text-gray-300">
                        {r.tyreSize}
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
                      <td className="border border-gray-500 px-3 py-2.5 text-center dark:border-gray-500">
                        <button
                          onClick={() => removeRow(r.id)}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {rows.length === 0 && (
                    <tr>
                      <td colSpan={10} className="py-12 text-center">
                        <div className="flex flex-col items-center justify-center gap-3">
                          <img
                            src={emptyStateImage}
                            alt="No items added"
                            className="max-h-32 w-auto opacity-60 sm:max-h-40"
                          />
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            No items added yet.
                          </span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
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

        {/* CHARGES & SUMMARY: Only Other Charge + Discount */}
        <div className="grid grid-cols-1 gap-4 px-3 pb-4 sm:px-4 sm:pb-6 md:px-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="h-full rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800/50">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Other Charge
                  </label>
                  <Input
                    placeholder="Enter Other Charge"
                    value={otherCharge}
                    onChange={(e) => setOtherCharge(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Discount
                  </label>
                  <Input
                    placeholder="Enter Discount"
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    className="w-full"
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
                {selectedParty &&
                  (isSameState
                    ? [
                        ["CGST", cgst],
                        ["SGST", sgst],
                      ]
                    : [["IGST", igst]]
                  ).map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between border-t border-gray-100 pt-2 dark:border-gray-700/60"
                    >
                      <span className="text-gray-600 dark:text-gray-400">
                        {label}
                      </span>
                      <span className="font-semibold text-gray-900 dark:text-gray-100">
                        ₹ {fmt(Number(value))}
                      </span>
                    </div>
                  ))}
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
        <div className="px-3 pb-4 sm:px-4 sm:pb-6 md:px-6">
          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800/50">
            <h3 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-blue-400">
              <span>💳</span> Payment Terms
            </h3>

            <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="max-w-xs">
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Terms
                </label>
                <Listbox
                  data={termsOptions}
                  value={
                    termsOptions.find((t) => t.value === terms) ||
                    termsOptions[0]
                  }
                  onChange={(val: any) => {
                    const selectedTerm = val.value as TermsType;
                    setTerms(selectedTerm);
                    if (selectedTerm === "Credit") {
                      setCashAccount("");
                      setBankAccount("");
                      setCashAmountInput("");
                      setBankAmountInput("");
                    } else if (selectedTerm === "Cash") {
                      setDueDate("");
                      setBankAccount("");
                      setBankAmountInput("");
                    } else if (selectedTerm === "Bank") {
                      setDueDate("");
                      setCashAccount("");
                      setCashAmountInput("");
                    } else if (selectedTerm === "Cash/Bank") {
                      setDueDate("");
                    }
                  }}
                  displayField="label"
                />
              </div>

              {terms === "Credit" && (
                <div className="max-w-xs">
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Due Date
                  </label>
                  <DatePicker
                    value={dueDate ? parseLocalDate(dueDate) : undefined}
                    options={{ disableMobile: true }}
                    onChange={(selectedDates: Date[]) => {
                      const val = selectedDates[0];
                      if (val instanceof Date && !isNaN(val.getTime())) {
                        setDueDate(formatLocalDate(val));
                      }
                    }}
                    placeholder="Select Date"
                    className="w-full"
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
                  ₹ {fmt(cashAmtNum)}
                </div>
              </div>
              <div className="rounded-lg border border-purple-100 bg-purple-50/70 p-3 dark:border-purple-900/40 dark:bg-purple-950/30">
                <div className="text-xs font-medium text-purple-700 dark:text-purple-300">
                  Bank Amount
                </div>
                <div className="mt-1 text-base font-bold text-purple-700 dark:text-purple-300">
                  ₹ {fmt(bankAmtNum)}
                </div>
              </div>
              <div className="rounded-lg border border-orange-100 bg-orange-50/70 p-3 dark:border-orange-900/40 dark:bg-orange-950/30">
                <div className="text-xs font-medium text-orange-700 dark:text-orange-300">
                  {terms === "Credit" ? "Credit Amount" : "Pending Amount"}
                </div>
                <div className="mt-1 text-base font-bold text-orange-700 dark:text-orange-300">
                  ₹ {fmt(pendingAmtNum)}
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
                      Select Cash Account
                    </label>
                    <Combobox
                      data={cashAccounts.map((acc) => ({
                        label: acc.accountName,
                        value: acc.id,
                        mobile: acc.mobile,
                        openingBalance: acc.openingBalance,
                      }))}
                      value={(() => {
                        const selected = cashAccounts.find(
                          (acc) => Number(acc.id) === Number(cashAccount),
                        );
                        return selected
                          ? {
                              label: selected.accountName,
                              value: selected.id,
                              mobile: selected.mobile,
                              openingBalance: selected.openingBalance,
                            }
                          : null;
                      })()}
                      onChange={(val: any) => setCashAccount(val.value)}
                      displayField="label"
                      placeholder="Select Cash Account"
                      searchFields={["label", "mobile"]}
                    />
                  </div>
                  {terms === "Cash/Bank" && (
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Cash Amount
                      </label>
                      <Input
                        type="number"
                        placeholder="Enter Cash Amount"
                        value={cashAmountInput}
                        onChange={(e) => setCashAmountInput(e.target.value)}
                        className="w-full"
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
                      Select Bank Account
                    </label>
                    <Combobox
                      data={bankAccounts.map((acc) => ({
                        label: acc.accountName,
                        value: acc.id,
                        mobile: acc.mobile,
                        openingBalance: acc.openingBalance,
                      }))}
                      value={(() => {
                        const selected = bankAccounts.find(
                          (acc) => Number(acc.id) === Number(bankAccount),
                        );
                        return selected
                          ? {
                              label: selected.accountName,
                              value: selected.id,
                              mobile: selected.mobile,
                              openingBalance: selected.openingBalance,
                            }
                          : null;
                      })()}
                      onChange={(val: any) => setBankAccount(val.value)}
                      displayField="label"
                      placeholder="Select Bank Account"
                      searchFields={["label", "mobile"]}
                    />
                  </div>
                  {terms === "Cash/Bank" && (
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Bank Amount
                      </label>
                      <Input
                        type="number"
                        placeholder="Enter Bank Amount"
                        value={bankAmountInput}
                        onChange={(e) => setBankAmountInput(e.target.value)}
                        className="w-full"
                      />
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Mode
                  </label>
                  <div className="flex flex-wrap gap-4">
                    {paymentModeOptions.map((opt) => (
                      <label
                        key={opt.value}
                        className="flex cursor-pointer items-center gap-1.5 text-sm text-gray-800 dark:text-gray-200"
                      >
                        <input
                          type="radio"
                          name="paymentMode"
                          checked={bankDetails.paymentMode === opt.value}
                          onChange={() =>
                            updateBankDetails("paymentMode", opt.value)
                          }
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>

                {bankDetails.paymentMode === "CHEQUE" && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Cheque No.
                      </label>
                      <Input
                        placeholder="Enter Cheque No"
                        value={bankDetails.chequeNo}
                        onChange={(e) =>
                          updateBankDetails("chequeNo", e.target.value)
                        }
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Cheque Date
                      </label>
                      <DatePicker
                        value={
                          bankDetails.chequeDate
                            ? parseLocalDate(bankDetails.chequeDate)
                            : undefined
                        }
                        options={{ disableMobile: true }}
                        onChange={(selectedDates: Date[]) => {
                          updateBankDetails(
                            "chequeDate",
                            formatLocalDate(selectedDates[0] || null),
                          );
                        }}
                        placeholder="Select Date"
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Cheque Clear Date
                      </label>
                      <DatePicker
                        value={
                          bankDetails.clearDate
                            ? parseLocalDate(bankDetails.clearDate)
                            : undefined
                        }
                        options={{ disableMobile: true }}
                        onChange={(selectedDates: Date[]) => {
                          updateBankDetails(
                            "clearDate",
                            formatLocalDate(selectedDates[0] || null),
                          );
                        }}
                        placeholder="Select Date"
                        className="w-full"
                      />
                    </div>
                  </div>
                )}

                <div className="mt-4">
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Narration
                  </label>
                  <Input
                    placeholder="Enter Narration"
                    value={bankDetails.narration}
                    onChange={(e) =>
                      updateBankDetails("narration", e.target.value)
                    }
                    className="w-full"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-center px-3 pb-6">
          <button
            onClick={handleSave}
            className="bg-primary-500 hover:bg-primary-600 w-full cursor-pointer rounded-lg px-10 py-2.5 text-sm font-bold text-white transition-colors sm:w-auto"
          >
            {isEdit ? "Update" : "Save"}
          </button>
        </div>
      </div>

      {/* Vehicle/Item Selection Drawer */}
      <SideDrawer
        show={vehicleModalOpen}
        onClose={() => {
          setVehicleModalOpen(false);
          setVehicleSearch("");
        }}
        title="Tyre Items"
        widthClass="max-w-[1600px]"
      >
        <div className="relative mb-4">
          <MagnifyingGlassIcon className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Search tyre items..."
            value={vehicleSearch}
            onChange={(e) => setVehicleSearch(e.target.value)}
            className="dark:border-dark-500 dark:bg-dark-800 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 pl-10 text-sm outline-none"
          />
        </div>

        <div className="dark:border-dark-500 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="dark:bg-dark-600 bg-gray-100 text-left whitespace-nowrap">
                <th className="w-12 p-2">#</th>
                <th className="p-2">Serial No</th>
                <th className="p-2">Tyre Name</th>
                <th className="p-2">Brand</th>
                <th className="p-2">Item Code</th>

                <th className="p-2">Available Qty</th>
                <th className="p-2">GST</th>
                <th className="p-2">Tyre Size</th>
                <th className="p-2">Selling Price</th>
              </tr>
            </thead>
            <tbody>
              {stockList.map(({ v, serialNo, availableQty }) => (
                <tr
                  key={`${v.id}-${serialNo}`}
                  className="dark:border-dark-500 border-t border-gray-200 whitespace-nowrap"
                >
                  <td className="p-2 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        handleVehicleSelect(v, serialNo, availableQty)
                      }
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded bg-green-600 text-white hover:bg-green-700"
                    >
                      ✓
                    </button>
                  </td>
                  <td className="p-2 font-mono font-semibold">{serialNo}</td>
                  <td className="p-2">{v.itemName}</td>
                  <td className="p-2">{v.brandName}</td>
                  <td className="p-2">{v.itemCode}</td>

                  <td className="p-2">{availableQty}</td>
                  <td className="p-2">{v.taxSlab}%</td>
                  <td className="p-2">{v.tyreSize}</td>
                  <td className="p-2">{v.sellingPrice}</td>
                </tr>
              ))}
              {stockList.length === 0 && (
                <tr>
                  <td colSpan={9} className="p-4 text-center text-gray-500">
                    No stock found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </SideDrawer>

      {/* Create Account SideDrawer */}
      <SideDrawer
        show={accountModalOpen}
        onClose={() => {
          setAccountModalOpen(false);
          setAccountForm(emptyAccount);
          setAccountTouched(false);
        }}
        title="Create Account"
        widthClass="max-w-3xl"
        footer={
          <>
            <Button
              variant="outlined"
              color="neutral"
              type="button"
              onClick={() => {
                setAccountModalOpen(false);
                setAccountForm(emptyAccount);
                setAccountTouched(false);
              }}
              className="h-10 w-1/2"
            >
              Cancel
            </Button>
            <Button
              color="primary"
              type="button"
              onClick={handleCreateAccount}
              className="h-10 w-1/2"
            >
              Create Account
            </Button>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
              Account Name <span className="text-red-500">*</span>
            </label>
            <Input
              placeholder="Enter Account Name"
              value={accountForm.accountName}
              onChange={(e) => updateAccountForm("accountName", e.target.value)}
              className={`w-full ${accountTouched && !accountForm.accountName.trim() ? "border-red-500" : ""}`}
            />
            {getAccountError("accountName") && (
              <p className="mt-1 text-xs text-red-500">
                {getAccountError("accountName")}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
              Group
            </label>
            <Listbox
              data={groupOptions}
              value={
                groupOptions.find((x) => x.value === accountForm.group) || null
              }
              onChange={(val: any) =>
                updateAccountForm("group", val?.value || "")
              }
              placeholder="Select Group"
            />
            {getAccountError("group") && (
              <p className="mt-1 text-xs text-red-500">
                {getAccountError("group")}
              </p>
            )}
          </div>
          {isCreditorGroup && (
            <>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
                  Opening Balance
                </label>
                <Input
                  placeholder="Opening Balance"
                  value={accountForm.openingBalance}
                  onChange={(e) =>
                    updateAccountForm("openingBalance", e.target.value)
                  }
                />
                {getAccountError("openingBalance") && (
                  <p className="mt-1 text-xs text-red-500">
                    {getAccountError("openingBalance")}
                  </p>
                )}
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
                  Dr / Cr
                </label>
                <Listbox
                  data={drCrOptions}
                  value={
                    drCrOptions.find((x) => x.value === accountForm.drCr) ||
                    null
                  }
                  onChange={(val: any) =>
                    updateAccountForm("drCr", val?.value || "")
                  }
                  placeholder="Select Dr / Cr"
                />
                {getAccountError("drCr") && (
                  <p className="mt-1 text-xs text-red-500">
                    {getAccountError("drCr")}
                  </p>
                )}
              </div>
            </>
          )}
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
              Mobile <span className="text-red-500">*</span>
            </label>
            <Input
              placeholder="Mobile"
              value={accountForm.mobile}
              onChange={(e) => updateAccountForm("mobile", e.target.value)}
              className={`w-full ${accountTouched && !accountForm.mobile.trim() ? "border-red-500" : ""}`}
            />
            {getAccountError("mobile") && (
              <p className="mt-1 text-xs text-red-500">
                {getAccountError("mobile")}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
              Country <span className="text-red-500">*</span>
            </label>
            <Combobox
              data={countryOptions}
              displayField="label"
              searchFields={["label"]}
              placeholder="Search Country"
              value={
                countryOptions.find(
                  (o) => o.value === accountForm.countryCode,
                ) || null
              }
              onChange={(selected: { value: string; label: string } | null) => {
                updateAccountForm("countryCode", selected?.value || "");
                updateAccountForm("country", selected?.label || "");
                updateAccountForm("stateCode", "");
                updateAccountForm("state", "");
                updateAccountForm("district", "");
                updateAccountForm("city", "");
              }}
            />
            {getAccountError("countryCode") && (
              <p className="mt-1 text-xs text-red-500">
                {getAccountError("countryCode")}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
              State <span className="text-red-500">*</span>
            </label>
            <div
              className={
                !accountForm.countryCode ? "pointer-events-none opacity-60" : ""
              }
            >
              <Combobox
                data={stateOptions}
                displayField="label"
                searchFields={["label"]}
                placeholder="Search State"
                value={
                  stateOptions.find((o) => o.value === accountForm.stateCode) ||
                  null
                }
                onChange={(
                  selected: { value: string; label: string } | null,
                ) => {
                  updateAccountForm("stateCode", selected?.value || "");
                  updateAccountForm("state", selected?.label || "");
                  updateAccountForm("district", "");
                  updateAccountForm("city", "");
                }}
              />
            </div>
            {getAccountError("stateCode") && (
              <p className="mt-1 text-xs text-red-500">
                {getAccountError("stateCode")}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
              District <span className="text-red-500">*</span>
            </label>
            <div
              className={
                !accountForm.stateCode ? "pointer-events-none opacity-60" : ""
              }
            >
              <Combobox
                data={districtOptions}
                displayField="label"
                searchFields={["label"]}
                placeholder="Search District"
                value={
                  districtOptions.find(
                    (o) => o.value === accountForm.district,
                  ) || null
                }
                onChange={(selected: { value: string; label: string } | null) =>
                  updateAccountForm("district", selected?.value || "")
                }
              />
            </div>
            {getAccountError("district") && (
              <p className="mt-1 text-xs text-red-500">
                {getAccountError("district")}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
              City <span className="text-red-500">*</span>
            </label>
            <div
              className={
                !accountForm.stateCode ? "pointer-events-none opacity-60" : ""
              }
            >
              <Combobox
                data={cityOptions}
                displayField="label"
                searchFields={["label"]}
                placeholder="Search City"
                value={
                  cityOptions.find((o) => o.value === accountForm.city) || null
                }
                onChange={(selected: { value: string; label: string } | null) =>
                  updateAccountForm("city", selected?.value || "")
                }
              />
            </div>
            {getAccountError("city") && (
              <p className="mt-1 text-xs text-red-500">
                {getAccountError("city")}
              </p>
            )}
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
              Address <span className="text-red-500">*</span>
            </label>
            <Input
              placeholder="Enter Address"
              value={accountForm.address}
              onChange={(e) => updateAccountForm("address", e.target.value)}
              className={`w-full ${accountTouched && !accountForm.address.trim() ? "border-red-500" : ""}`}
            />
            {getAccountError("address") && (
              <p className="mt-1 text-xs text-red-500">
                {getAccountError("address")}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
              PAN Card
            </label>
            <Input
              placeholder="PAN Card Number"
              value={accountForm.panCard}
              onChange={(e) => {
                const val = e.target.value.toUpperCase();
                updateAccountForm("panCard", val);
                validateField("panCard", val);
              }}
              error={accountErrors.panCard}
              className="w-full"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm dark:text-gray-300">
              Aadhar Card No
            </label>
            <Input
              placeholder="Aadhar Number"
              value={accountForm.aadharCard}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "").slice(0, 12);
                updateAccountForm("aadharCard", val);
                validateField("aadharCard", val);
              }}
              error={accountErrors.aadharCard}
              className="w-full"
            />
          </div>
        </div>
      </SideDrawer>
    </div>
  );
};

export default TyreSalesBill;
