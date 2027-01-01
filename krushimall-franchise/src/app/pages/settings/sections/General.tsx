import { useEffect, useState } from "react";
import { toast } from "sonner";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { Country, State, City } from "country-state-city";
import { Avatar, Button, Input } from "@/components/ui";
import { Combobox } from "@/components/shared/form/StyledCombobox";
import apiHelper from "@/utils/apiHelper";

const PREFIX_OPTIONS = [
  { value: "BATTERY_PURCHASE", label: "BATTERY PURCHASE" },
  { value: "BATTERY_SALES", label: "BATTERY SALES" },
  { value: "TYRE_PURCHASE", label: "TYRE PURCHASE" },
  { value: "TYRE_SALES", label: "TYRE SALES" },
  { value: "IRRIGATION_PURCHASE", label: "IRRIGATION PURCHASE" },
  { value: "IRRIGATION_SALES", label: "IRRIGATION SALES" },
  { value: "IMPLEMENT_PURCHASE", label: "IMPLEMENT PURCHASE" },
  { value: "IMPLEMENT_SALES", label: "IMPLEMENT SALES" },
  { value: "CASH_PAYMENT", label: "CASH PAYMENT" },
  { value: "CASH_RECEIPT", label: "CASH RECEIPT" },
  { value: "BANK_PAYMENT", label: "BANK PAYMENT" },
  { value: "BANK_RECEIPT", label: "BANK RECEIPT" },
  { value: "CONTRA", label: "CONTRA" },
  { value: "IMPLEMENT_QUOTATION", label: "IMPLEMENT QUOTATION/Lead" },
  { value: "TYRE_SALES", label: "TYRE SALES" },
  { value: "BATTERY_SALES", label: "BATTERY SALES" },
];

export default function General() {
  const [info, setInfo] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [rows, setRows] = useState<any[]>([]);
  const [form, setForm] = useState({ prefixFor: "", prefix: "" });

  const fetchInfo = async () => {
    try {
      const res: any = await apiHelper.get("/franchise/profile");
      setInfo(res.data);
    } catch {
      toast.error("Failed to load profile");
    }
  };

  const fetchPrefixes = async () => {
    try {
      const res: any = await apiHelper.get("/franchise/profile/prefixes");
      setRows(res.data || []);
    } catch {
      toast.error("Failed to load prefixes");
    }
  };

  useEffect(() => {
    fetchInfo();
    fetchPrefixes();
  }, []);

  const handleSave = async () => {
    try {
      await apiHelper.put("/franchise/profile", info);
      toast.success("Profile updated");
      setIsEditing(false);
      fetchInfo();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    }
  };

  const handleSavePrefix = async () => {
    try {
      await apiHelper.post("/franchise/profile/prefixes", form);
      toast.success("Prefix saved");
      setForm({ prefixFor: "", prefix: "" });
      fetchPrefixes();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to save prefix");
    }
  };

  const countries = Country.getAllCountries().map((c) => ({
    value: c.isoCode,
    label: c.name,
  }));
  const countryIso =
    countries.find(
      (c) => c.label === info?.country || c.value === info?.country,
    )?.value || "";
  const states = State.getStatesOfCountry(countryIso).map((s) => ({
    value: s.isoCode,
    label: s.name,
  }));
  const stateIso =
    states.find((s) => s.label === info?.state || s.value === info?.state)
      ?.value || "";
  const cities = City.getCitiesOfState(countryIso, stateIso).map((c) => ({
    value: c.name,
    label: c.name,
  }));

  const field = (key: string, label: string, locked = false) => (
    <Input
      label={label}
      value={info?.[key] || ""}
      readOnly={locked || !isEditing}
      onChange={(e) => setInfo({ ...info, [key]: e.target.value })}
      className="rounded-xl"
    />
  );

  const select = (
    key: string,
    label: string,
    data: any[],
    clear: object = {},
  ) => (
    <div>
      <label className="mb-1 inline-block">{label}</label>
      <div className={!isEditing ? "pointer-events-none" : ""}>
        <Combobox
          data={data}
          displayField="label"
          searchFields={["label"]}
          placeholder={`Select ${label}`}
          value={
            data.find(
              (o) => o.label === info?.[key] || o.value === info?.[key],
            ) || null
          }
          onChange={(s: any) =>
            setInfo({ ...info, ...clear, [key]: s?.label || "" })
          }
        />
      </div>
    </div>
  );

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <h5 className="dark:text-dark-50 text-lg font-medium text-gray-800">
          {info?.name || "Franchise Profile"}
        </h5>
        <Avatar size={20} src="/images/avatar/avatar-20.jpg" />
      </div>
      <div className="dark:bg-dark-500 my-5 h-px bg-gray-200" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {field("franchiseCode", "Franchise Code", true)}
        {field("name", "Franchise Name")}
        {field("ownerName", "Owner Name")}
        {field("email", "Email", true)}
        {field("mobile", "Mobile Number")}
        {field("alternateMobile", "Alternate Mobile")}
        {field("gstNumber", "GST Number")}
        {field("panNumber", "PAN Number")}
        {select("country", "Country", countries, {
          state: "",
          district: "",
          city: "",
        })}
        {select("state", "State", states, { district: "", city: "" })}
        {select("district", "District", cities)}
        {select("city", "City", cities)}
        {field("pincode", "Pincode")}
        {field("address", "Address")}
      </div>

      <div className="mt-8 flex justify-end gap-3">
        {!isEditing ? (
          <Button color="primary" onClick={() => setIsEditing(true)}>
            <PencilSquareIcon className="size-4" />
          </Button>
        ) : (
          <>
            <Button
              onClick={() => {
                setIsEditing(false);
                fetchInfo();
              }}
            >
              Cancel
            </Button>
            <Button color="primary" onClick={handleSave}>
              Save
            </Button>
          </>
        )}
      </div>

      <div className="dark:bg-dark-500 my-7 h-px bg-gray-200" />

      <h3 className="mb-4 text-lg font-semibold">Prefix Settings</h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label className="mb-1 inline-block">Prefix For</label>
          <Combobox
            data={PREFIX_OPTIONS}
            displayField="label"
            searchFields={["label"]}
            placeholder="Select Prefix"
            value={
              PREFIX_OPTIONS.find((o) => o.value === form.prefixFor) || null
            }
            onChange={(s: any) =>
              setForm({ ...form, prefixFor: s?.value || "" })
            }
          />
        </div>
        <Input
          label="Prefix"
          value={form.prefix}
          onChange={(e) =>
            setForm({ ...form, prefix: e.target.value.toUpperCase() })
          }
        />
        <div className="flex items-end">
          <Button color="primary" onClick={handleSavePrefix}>
            {rows.some((r) => r.prefixFor === form.prefixFor)
              ? "Update Prefix"
              : "Add Prefix"}
          </Button>
        </div>
      </div>

      <table className="mt-6 w-full border-collapse">
        <thead>
          <tr>
            <th className="border border-gray-700 p-3 text-left">Prefix For</th>
            <th className="border border-gray-700 p-3 text-left">Prefix</th>
            <th className="border border-gray-700 p-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td className="border border-gray-700 p-3">{r.prefixFor}</td>
              <td className="border border-gray-700 p-3">{r.prefix}</td>
              <td className="border border-gray-700 p-3 text-center">
                <Button
                  isIcon
                  color="primary"
                  className="size-8 rounded-lg"
                  onClick={() =>
                    setForm({ prefixFor: r.prefixFor, prefix: r.prefix })
                  }
                >
                  <PencilSquareIcon className="size-4" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
