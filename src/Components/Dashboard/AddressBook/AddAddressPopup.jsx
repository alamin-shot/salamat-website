"use client";

import { useState, useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";

const LABELS = [
  { key: "office", icon: "💼", display: "OFFICE" },
  { key: "home", icon: "🏠", display: "HOME" },
  { key: "others", icon: "📍", display: "OTHERS" },
];

const initialForm = {
  district_id: "",
  district_name: "",
  area_id: "",
  area_name: "",
  thana: "",
  postcode: "",
  street: "",
  label: "office",
};

function Field({ label, required, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-gray-500 tracking-wide">
        {label}
        {required && <span className="text-orange-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 " +
  "bg-gray-50 outline-none transition-all duration-150 " +
  "focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100 " +
  "placeholder:text-gray-300";

export default function AddAddressPopup({
  onClose,
  onSave,
  initialData = null,
}) {
  const [form, setForm] = useState(initialForm);
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState({});
  const [saveLoading, setSaveLoading] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  const [districts, setDistricts] = useState([]);
  const [areas, setAreas] = useState([]);
  const [districtsLoading, setDistrictsLoading] = useState(true);
  const [areasLoading, setAreasLoading] = useState(false);

  // ✅ Districts fetch
  useEffect(() => {
    const fetchDistricts = async () => {
      setDistrictsLoading(true);
      try {
        const data = await clientFetchAPI("/districts", "GET");
        setDistricts(data?.data || []);
      } catch (err) {
        console.error("Districts fetch failed:", err);
      } finally {
        setDistrictsLoading(false);
      }
    };
    fetchDistricts();
  }, []);

  // ✅ Areas fetch — district_id change হলে
  useEffect(() => {
    if (!form.district_id) {
      setAreas([]);
      return;
    }
    const fetchAreas = async () => {
      setAreasLoading(true);
      try {
        const data = await clientFetchAPI(`/areas/${form.district_id}`, "GET");
        setAreas(data?.data || []);
      } catch (err) {
        console.error("Areas fetch failed:", err);
      } finally {
        setAreasLoading(false);
      }
    };
    fetchAreas();
  }, [form.district_id]);

  // ✅ areas load  edit mode এ area_id + thana + postcode confirm
  useEffect(() => {
    if (!isEditMode || areas.length === 0 || !initialData?.area_id) return;
    setForm((p) => ({
      ...p,
      area_id: initialData.area_id || "",
      thana: initialData.area?.thana || "",
      postcode: initialData.area?.postcode || "",
    }));
  }, [areas]);

  // ✅ Animation
  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(t);
  }, []);

  // ✅ Edit mode এ form populate
  useEffect(() => {
    if (!initialData || !initialData.id) {
      setForm(initialForm);
      setIsEditMode(false);
      return;
    }
    setIsEditMode(true);
    setForm({
      ...initialForm,
      district_id: initialData.district_id || "",
      area_id: initialData.area_id || "",
      thana: initialData.area?.thana || "",
      postcode: initialData.area?.postcode || "",
      street: initialData.street || "",
      label: initialData.label || "office",
    });
  }, [initialData]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 260);
  };

  const set = (field, value) => setForm((p) => ({ ...p, [field]: value }));

  const handleDistrictChange = (e) => {
    const selected = districts.find((d) => d.id == e.target.value);
    setIsEditMode(false);
    setForm((p) => ({
      ...p,
      district_id: selected?.id || "",
      district_name: selected?.name || "",
      area_id: "",
      area_name: "",
      thana: "",
      postcode: "",
    }));
    setErrors((p) => ({ ...p, district_id: null }));
  };

  const handleAreaChange = (e) => {
    const selected = areas.find((a) => a.id == e.target.value);
    setForm((p) => ({
      ...p,
      area_id: selected?.id || "",
      area_name: selected?.name || "",
      thana: selected?.thana || "",
      postcode: selected?.postcode || "",
    }));
    setErrors((p) => ({ ...p, area_id: null }));
  };

  const validate = () => {
    const required = {
      district_id: "District",
      area_id: "Upazila / Area",
      street: "Street Address",
    };
    const next = {};
    Object.entries(required).forEach(([k, label]) => {
      if (!form[k]?.toString().trim()) next[k] = `${label} is required`;
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaveLoading(true);
    try {
      await onSave({
        new_district_id: form.district_id,
        area_id: form.area_id,
        thana: form.thana,
        postcode: form.postcode,
        street: form.street,
        label: form.label,
      });
    } finally {
      setSaveLoading(false);
    }
  };

  const overlayBase =
    "fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-250";
  const boxBase =
    "relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl transition-all duration-[260ms]";

  return (
    <div
      className={`${overlayBase} bg-black/40 ${visible ? "opacity-100" : "opacity-0"}`}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div
        className={`${boxBase} ${visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-95"} h-[75vh] lg:h-auto `}
      >
        <div className="h-1 w-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-t-2xl" />

        <div className="p-7 ">
          {/* Title */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              {initialData?.id ? "Edit Address" : "Add New Address"}
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              {initialData?.id
                ? "Update your saved address details."
                : "Fill in the details below to save a new delivery address."}
            </p>
          </div>

          {/* District + Area + Thana */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            {/* District */}
            <Field label="District" required>
              <div className="relative">
                <select
                  className={`${inputCls} appearance-none pr-8 ${errors.district_id ? "border-red-400 focus:ring-red-100" : ""} ${districtsLoading ? "opacity-50" : ""}`}
                  value={form.district_id}
                  onChange={handleDistrictChange}
                  disabled={districtsLoading}
                >
                  <option value="">
                    {districtsLoading ? "Loading..." : "Select District"}
                  </option>
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
                  ▾
                </span>
              </div>
              {errors.district_id && (
                <p className="text-xs text-red-400 mt-0.5">
                  {errors.district_id}
                </p>
              )}
            </Field>

            {/* Area */}
            <Field label="Upazila / Area" required>
              <div className="relative">
                <select
                  className={`${inputCls} appearance-none pr-8 disabled:opacity-50 ${errors.area_id ? "border-red-400 focus:ring-red-100" : ""}`}
                  value={form.area_id}
                  onChange={handleAreaChange}
                  disabled={!form.district_id || areasLoading}
                >
                  <option value="">
                    {areasLoading ? "Loading..." : "Select Area"}
                  </option>
                  {areas.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
                  ▾
                </span>
              </div>
              {errors.area_id && (
                <p className="text-xs text-red-400 mt-0.5">{errors.area_id}</p>
              )}
            </Field>

            {/* Thana */}
            <Field label="Thana">
              <input
                className={inputCls}
                placeholder="Enter your thana"
                value={form.thana}
                onChange={(e) => set("thana", e.target.value)}
              />
            </Field>
          </div>

          {/* Postal Code + Street */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {/* Postcode */}
            <Field label="Postal Code">
              <input
                className={inputCls}
                placeholder="Enter your postal code"
                value={form.postcode}
                onChange={(e) => set("postcode", e.target.value)}
              />
            </Field>

            {/* Street */}
            <div className="sm:col-span-2">
              <Field label="Street Address" required>
                <input
                  className={`${inputCls} ${errors.street ? "border-red-400 focus:ring-red-100" : ""}`}
                  placeholder="Enter your street"
                  value={form.street}
                  onChange={(e) => {
                    set("street", e.target.value);
                    setErrors((p) => ({ ...p, street: null }));
                  }}
                />
                {errors.street && (
                  <p className="text-xs text-red-400 mt-0.5">{errors.street}</p>
                )}
              </Field>
            </div>
          </div>

          <div className="h-px bg-gray-100 mb-5" />

          {/* Label selector */}
          <p className="text-sm font-semibold text-gray-600 mb-3">
            Select a label for effective delivery:
          </p>
          <div className="flex gap-3 flex-wrap mb-7">
            {LABELS.map(({ key, icon, display }) => (
              <button
                key={key}
                onClick={() => set("label", key)}
                className={`flex items-center gap-2 border rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-150
                                    ${
                                      form.label === key
                                        ? "border-orange-500 text-orange-500 bg-orange-50 shadow-sm shadow-orange-100"
                                        : "border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50"
                                    }`}
              >
                <span className="text-base">{icon}</span>
                {display}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button
              onClick={handleClose}
              className="bg-gray-100 hover:bg-gray-200 text-gray-500 font-semibold text-sm px-7 py-3 rounded-full transition-colors duration-150"
            >
              CANCEL
            </button>
            <button
              onClick={handleSave}
              disabled={saveLoading}
              className="bg-primary hover:bg-orange-600 active:scale-95 text-white font-semibold text-sm px-8 py-3 rounded-full shadow-md shadow-orange-200 transition-all duration-150 disabled:opacity-60"
            >
              {saveLoading ? "Saving..." : "SAVE"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
