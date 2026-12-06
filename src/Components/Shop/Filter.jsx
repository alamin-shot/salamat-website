"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useEffect, useCallback, useRef } from "react";
import fetchAPI from "@/utils/fetchAPI";
import { SlidersHorizontal, X, ChevronDown, Check, Search } from "lucide-react";

const SORT_OPTIONS = [
  { label: "Default", value: "" },
  { label: "Price: Low → High", value: "price_asc" },
  { label: "Price: High → Low", value: "price_desc" },
];

const STOCK_OPTIONS = [
  { label: "All", value: "" },
  { label: "In Stock", value: "in_stock" },
  { label: "Out of Stock", value: "out_of_stock" },
];

const inputCls = `h-[38px] w-full bg-gray-50 border border-gray-200 rounded-lg px-3 text-sm text-gray-800
  focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 focus:bg-white transition-all`;

/* ── Polished Custom Select ─────────────────────────────────── */
function CustomSelect({ value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedOption = options.find((o) => o.value === value) || options[0];

  return (
    <div ref={ref} className="relative w-full">
      <button
        onClick={() => setOpen(!open)}
        className={`${inputCls} flex items-center justify-between text-left cursor-pointer`}
      >
        <span className="truncate">{selectedOption?.label || placeholder}</span>
        <ChevronDown
          size={13}
          className={`text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute top-[calc(100%+5px)] left-0 right-0 z-[60] bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
          <ul className="py-1">
            {options.map((o) => (
              <li
                key={o.value}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className={`flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-orange-50 hover:text-orange-700
                  ${value === o.value ? "text-orange-700 font-medium bg-orange-50" : "text-gray-700"}`}
              >
                {o.label}
                {value === o.value && (
                  <Check size={13} className="text-orange-500" />
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ── Brand search combobox ───────────────────────────────────── */
function BrandCombobox({ value, onChange, brands, inputCls }) {
  const [query, setQuery] = useState(value || "");
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    setQuery(value || "");
  }, [value]);

  const filtered = brands.filter((b) =>
    b.name.toLowerCase().includes(query.toLowerCase()),
  );

  const select = (b) => {
    onChange(b.slug);
    setQuery(b.name);
    setOpen(false);
  };

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative w-full">
      <div className="relative">
        <Search
          size={13}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
        />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search brand…"
          className={`${inputCls} pl-8 pr-8`}
        />
        <ChevronDown
          size={13}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
        />
      </div>
      {open && (
        <div className="absolute top-[calc(100%+5px)] left-0 right-0 z-50 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden min-w-[180px]">
          {filtered.length === 0 ? (
            <p className="text-center text-xs text-gray-400 py-3">
              No brand found
            </p>
          ) : (
            <ul className="max-h-48 overflow-y-auto py-1">
              <li
                onMouseDown={() => select({ slug: "", name: "All brands" })}
                className={`flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-orange-50 hover:text-orange-700
                  ${!value ? "text-orange-700 font-medium bg-orange-50" : "text-gray-700"}`}
              >
                All brands
                {!value && <Check size={13} className="text-orange-500" />}
              </li>
              {filtered.map((b) => (
                <li
                  key={b.id}
                  onMouseDown={() => select(b)}
                  className={`flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-orange-50 hover:text-orange-700
                    ${value === b.slug ? "text-orange-700 font-medium bg-orange-50" : "text-gray-700"}`}
                >
                  {b.name}
                  {value === b.slug && (
                    <Check size={13} className="text-orange-500" />
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

/* ── Reusable field wrapper ──────────────────────────────────── */
function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
        {label}
      </span>
      {children}
    </div>
  );
}

/* ── Main Filter component ───────────────────────────────────── */
export default function Filter({ currentFilters = {} }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [minPrice, setMinPrice] = useState(currentFilters.min_price || "");
  const [maxPrice, setMaxPrice] = useState(currentFilters.max_price || "");
  const [sortBy, setSortBy] = useState(currentFilters.sort_by || "");
  const [brand, setBrand] = useState(currentFilters.brand || "");
  const [stock, setStock] = useState(currentFilters.stock || "");
  const [brands, setBrands] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetchAPI(`/brands`)
      .then((res) => setBrands(res?.data || []))
      .catch(() => setBrands([]));
  }, []);

  useEffect(() => {
    setMinPrice(searchParams.get("min_price") || "");
    setMaxPrice(searchParams.get("max_price") || "");
    setSortBy(searchParams.get("sort_by") || "");
    setBrand(searchParams.get("brand") || "");
    setStock(searchParams.get("stock") || "");
  }, [searchParams]);

  const applyFilters = useCallback(
    (overrides = {}) => {
      const merged = {
        min_price: minPrice,
        max_price: maxPrice,
        sort_by: sortBy,
        brand,
        stock,
        ...overrides,
      };
      const params = new URLSearchParams();
      params.set("page", "1");
      if (merged.min_price) params.set("min_price", merged.min_price);
      if (merged.max_price) params.set("max_price", merged.max_price);
      if (merged.sort_by) params.set("sort_by", merged.sort_by);
      if (merged.brand) params.set("brand", merged.brand);
      if (merged.stock) params.set("stock", merged.stock);
      router.push(`${pathname}?${params.toString()}`);
    },
    [minPrice, maxPrice, sortBy, brand, stock, pathname, router],
  );

  const clearFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSortBy("");
    setBrand("");
    setStock("");
    router.push(pathname);
  };

  const hasActiveFilters = minPrice || maxPrice || sortBy || brand || stock;

  const ActivePill = () =>
    hasActiveFilters ? (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-orange-50 text-orange-600 border border-orange-200 rounded-full px-2 py-0.5">
        <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
        Active
      </span>
    ) : null;

  return (
    <>
      {/* ─────────────── DESKTOP FILTER STRIP ─────────────────── */}
      <div className="hidden lg:flex items-end gap-3 mb-6 flex-wrap">
        <Field label="Sort by">
          <div className="w-[160px]">
            <CustomSelect
              value={sortBy}
              options={SORT_OPTIONS}
              onChange={(val) => {
                setSortBy(val);
                applyFilters({ sort_by: val });
              }}
            />
          </div>
        </Field>

        <Field label="Brand">
          <div className="w-[170px]">
            <BrandCombobox
              value={brand}
              brands={brands}
              inputCls={inputCls}
              onChange={(slug) => {
                setBrand(slug);
                applyFilters({ brand: slug });
              }}
            />
          </div>
        </Field>

        <Field label="Availability">
          <div className="w-[140px]">
            <CustomSelect
              value={stock}
              options={STOCK_OPTIONS}
              onChange={(val) => {
                setStock(val);
                applyFilters({ stock: val });
              }}
            />
          </div>
        </Field>

        <div className="h-5 w-px bg-gray-200 self-end mb-1" />

        <Field label="Price range">
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              min={0}
              onChange={(e) => setMinPrice(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && applyFilters()}
              className={`${inputCls} w-20`}
            />
            <span className="text-gray-300 text-sm">—</span>
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              min={0}
              onChange={(e) => setMaxPrice(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && applyFilters()}
              className={`${inputCls} w-20`}
            />
            <button
              onClick={() => applyFilters()}
              className="h-[38px] px-4 bg-primary hover:bg-primary/90 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
            >
              Apply
            </button>
          </div>
        </Field>

        {hasActiveFilters && (
          <>
            <div className="h-5 w-px bg-gray-200 self-end mb-1" />
            <button
              onClick={clearFilters}
              className="self-end h-[38px] flex items-center gap-1.5 text-[12px] text-orange-500 hover:text-orange-700 hover:bg-orange-50 px-3 rounded-lg transition-all"
            >
              <X size={12} strokeWidth={2.5} /> Clear all
            </button>
          </>
        )}
      </div>

      {/* ─────────────── MOBILE TRIGGER BAR ───────────────────── */}
      <div className="flex lg:hidden items-center justify-between gap-3 mb-4">
        <button
          onClick={() => setSidebarOpen(true)}
          className="flex items-center gap-2 h-[40px] px-4 bg-primary text-white rounded-lg text-sm font-medium transition-colors"
        >
          <SlidersHorizontal size={14} />
          Filters
          {hasActiveFilters && (
            <span className="bg-white/25 text-white text-[11px] font-semibold rounded-full px-2 py-0.5">
              {
                [minPrice, maxPrice, sortBy, brand, stock].filter(Boolean)
                  .length
              }
            </span>
          )}
        </button>

        <div className="relative flex-1 max-w-[180px]">
          <CustomSelect
            value={sortBy}
            options={SORT_OPTIONS}
            onChange={(val) => {
              setSortBy(val);
              applyFilters({ sort_by: val });
            }}
          />
        </div>
      </div>

      {/* ─────────────── MOBILE SIDEBAR ───────────────────────── */}
      <div
        onClick={() => setSidebarOpen(false)}
        className={`lg:hidden fixed inset-0 z-[9998] bg-black/40 transition-opacity duration-300
          ${sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      <div
        className={`lg:hidden fixed top-0 right-0 bottom-0 z-[9999] w-[300px] bg-white flex flex-col
        transition-transform duration-300 ease-[cubic-bezier(.4,0,.2,1)] border-l border-gray-100
        ${sidebarOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={15} className="text-gray-500" />
            <span className="text-[15px] font-semibold text-gray-900">
              Filters
            </span>
            <ActivePill />
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <X size={14} className="text-gray-600" strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          <div className="space-y-2">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
              Brand
            </p>
            <BrandCombobox
              value={brand}
              brands={brands}
              inputCls={`h-[40px] w-full bg-gray-50 border border-gray-200 rounded-lg px-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 focus:bg-white transition-all pl-8 pr-8`}
              onChange={(slug) => setBrand(slug)}
            />
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
              Availability
            </p>
            <CustomSelect
              value={stock}
              options={STOCK_OPTIONS}
              onChange={(val) => setStock(val)}
            />
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
              Price range
            </p>
            <div className="flex flex-row items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="h-[40px] w-full flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all"
              />
              <span className="text-gray-300 self-center">—</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="h-[40px] w-full flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all"
              />
            </div>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-gray-100 space-y-2">
          <button
            onClick={() => {
              applyFilters();
              setSidebarOpen(false);
            }}
            className="w-full h-[44px] bg-primary hover:bg-primary/90 text-white text-sm font-medium rounded-xl transition-colors"
          >
            Apply filters
          </button>
          {hasActiveFilters && (
            <button
              onClick={() => {
                clearFilters();
                setSidebarOpen(false);
              }}
              className="w-full h-[38px] bg-gray-50 hover:bg-gray-100 text-gray-600 text-sm rounded-xl border border-gray-200 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>
      </div>
    </>
  );
}
