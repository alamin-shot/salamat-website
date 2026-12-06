"use client";

import React, { useState, useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";

export default function DefaultShippingAddress() {
  const [addresses, setAddresses] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState("");

  // ✅ Addresses fetch
  useEffect(() => {
    const fetchAddresses = async () => {
      setLoading(true);
      try {
        const data = await clientFetchAPI("/customer/addresses", "GET");
        const list = data?.data || [];
        setAddresses(list);

        const defaultAddr = list.find((a) => a.is_default_shipping);
        if (defaultAddr) setSelectedId(defaultAddr.id);
      } catch (err) {
        console.error("Failed to fetch addresses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAddresses();
  }, []);

  // ✅ Save default shipping
  const handleSave = async () => {
    if (!selectedId) {
      setError("Please select an address");
      return;
    }
    setSaveLoading(true);
    setSaveSuccess(false);
    setError("");

    try {
      await clientFetchAPI(`/customer/default-address/${selectedId}`, "PATCH", {
        is_default_shipping: 1,
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      setError(err?.message || "Failed to save");
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Make Default Shipping Address
        </h2>

        <div className="w-full overflow-x-auto">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : addresses.length === 0 ? (
            <div className="text-center py-12 text-gray-400 text-sm">
              No addresses found.
            </div>
          ) : (
            <table className="w-full border-separate border-spacing-0">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3 rounded-l-lg">
                    Address
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">
                    Postcode
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">
                    Phone Number
                  </th>
                  <th className="text-right text-xs font-medium text-gray-500 px-4 py-3 rounded-r-lg">
                    Select
                  </th>
                </tr>
              </thead>
              <tbody>
                {addresses.map((addr) => (
                  <tr
                    key={addr.id}
                    onClick={() => setSelectedId(addr.id)}
                    className={`border-b border-gray-100 last:border-b-0 cursor-pointer transition-all duration-200 
                                        ${selectedId === addr.id ? "bg-orange-50/40" : "hover:bg-gray-50"}`}
                  >
                    <td className="px-4 py-5 align-middle">
                      <span className="inline-block bg-primary text-white text-[10px] tracking-wider font-bold rounded-full px-3 py-0.5 mb-1.5 uppercase">
                        {addr.label}
                      </span>
                      <p className="text-sm text-gray-600 font-medium">
                        {addr.street}
                      </p>
                    </td>
                    <td className="px-4 py-5 text-sm text-gray-500 align-middle">
                      {addr.area_detail || ""}
                    </td>
                    <td className="px-4 py-5 text-sm text-gray-500 align-middle">
                      {addr.contact?.phone || ""}
                    </td>
                    <td className="px-4 py-5 align-middle text-right">
                      <div className="flex justify-end items-center">
                        <input
                          type="radio"
                          name="shippingAddress"
                          checked={selectedId === addr.id}
                          onChange={() => setSelectedId(addr.id)}
                          className="w-5 h-5 cursor-pointer accent-orange-500 border-gray-300 focus:ring-orange-500"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Error */}
        {error && (
          <p className="text-xs text-red-500 font-medium mt-4 text-right">
            {error}
          </p>
        )}

        {/* Success */}
        {saveSuccess && (
          <p className="text-xs text-emerald-600 font-medium mt-4 text-right">
            Default shipping address saved!
          </p>
        )}

        <div className="flex justify-end mt-10">
          <button
            onClick={handleSave}
            disabled={saveLoading || loading}
            className="bg-primary hover:bg-orange-600 active:scale-95 text-white font-bold px-12 py-3.5 rounded-xl shadow-lg shadow-orange-200 transition-all disabled:opacity-60"
          >
            {saveLoading ? "Saving..." : "Save Default Address"}
          </button>
        </div>
      </div>
    </div>
  );
}
