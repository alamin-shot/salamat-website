"use client";

import AddAddressPopup from "@/Components/Dashboard/AddressBook/AddAddressPopup";
import Link from "next/link";
import { useState, useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";

export default function AddressBook() {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(null);

  // ✅ Addresses fetch
  const fetchAddresses = async () => {
    setLoading(true);
    try {
      const data = await clientFetchAPI("/customer/addresses", "GET");
      setAddresses(data?.data || []);
    } catch (err) {
      console.error("Failed to fetch addresses:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleSaveAddress = async (formData) => {
    try {
      if (editData?.id) {
        await clientFetchAPI(
          `/customer/addresses/${editData.id}`,
          "PUT",
          formData,
        );
      } else {
        await clientFetchAPI("/customer/addresses", "POST", formData);
      }
      await fetchAddresses();
      setEditData(null);
    } catch (err) {
      console.error("Failed to save address:", err);
    }
  };

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await clientFetchAPI(`/customer/addresses/${id}`, "DELETE");
      await fetchAddresses();
    } catch (err) {
      console.error("Failed to delete address:", err);
    } finally {
      setDeleteLoading(null);
    }
  };

  return (
    <div className="lg:min-h-screen dp">
      <title>Address Book - Tekzo Dashboard</title>
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <h2 className="text-xl font-semibold text-gray-900">Address Book</h2>
          <div className="flex items-center">
            <Link
              href={"/dashboard/default-shipping-address"}
              className="text-orange-500 text-sm font-medium hover:opacity-70 pr-4"
            >
              Make default shipping address
            </Link>
            <span className="w-px h-4 bg-gray-300 inline-block" />
            <Link
              href={"/dashboard/default-billing-address"}
              className="text-orange-500 text-sm font-medium hover:opacity-70 pl-4"
            >
              Make default billing address
            </Link>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          {loading ? (
            // ✅ Loading state
            <div className="flex justify-center items-center py-12">
              <div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : addresses.length === 0 ? (
            // ✅ Empty state
            <div className="text-center py-12 text-gray-400 text-sm">
              No addresses found. Add a new address.
            </div>
          ) : (
            <table className="w-full">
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
                  <th className="px-4 py-3" />
                  <th className="px-4 py-3 rounded-r-lg" />
                </tr>
              </thead>
              <tbody>
                {addresses.map((addr) => (
                  <tr
                    key={addr.id}
                    className="border-b border-gray-100 last:border-b-0"
                  >
                    <td className="px-4 py-4 align-middle">
                      <span className="inline-block bg-primary text-white text-[11px] font-bold rounded-full px-3 py-0.5 mb-1 uppercase">
                        {addr.label}
                      </span>
                      <p className="text-sm text-gray-500">{addr.street}</p>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-700 align-middle">
                      {addr.area_detail}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-700 align-middle">
                      {addr?.contact?.phone}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-400 whitespace-nowrap align-middle">
                      {addr.is_default_shipping && "Default Shipping Address "}
                      {addr.is_default_billing && "Default Billing Address"}
                    </td>
                    <td className="px-4 py-4 align-middle">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setEditData(addr)}
                          className="text-orange-500 text-sm font-semibold hover:opacity-70 tracking-wide"
                        >
                          EDIT
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={() => setEditData({})}
            className="bg-primary hover:bg-orange-600 text-white font-semibold text-sm px-8 py-4 rounded-full shadow-lg"
          >
            + Add New Address
          </button>
        </div>
      </div>

      {editData !== null && (
        <AddAddressPopup
          initialData={editData}
          onClose={() => setEditData(null)}
          onSave={handleSaveAddress}
        />
      )}
    </div>
  );
}
