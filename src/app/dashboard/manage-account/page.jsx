import React from "react";
import { Package, ShoppingBag, Heart, Edit2 } from "lucide-react";
import Link from "next/link";
import { getAuthUser } from "@/fetch-API/getAuthUser";
import {
  getRecentOrder,
  getStatistics,
  getDefaultShippingAndBillingAddress,
} from "@/fetch-API/getRecentOrder";

const AccountDashboard = async () => {
  const user = await getAuthUser();
  const recentOrders = await getRecentOrder();
  const statistics = await getStatistics();
  const defaultShippingAndBillingAddress =
    await getDefaultShippingAndBillingAddress();

  const stats = [
    {
      label: "Total Orders",
      value: statistics?.totalOrder || 0,
      icon: <Package className="w-6 h-6 text-blue-500" />,
    },
    {
      label: "Products in Bag",
      value: statistics?.totalCart || 0,
      icon: <ShoppingBag className="w-6 h-6 text-emerald-500" />,
    },
    {
      label: "Products in Wishlist",
      value: statistics?.totalWishlist || 0,
      icon: <Heart className="w-6 h-6 text-rose-500" />,
    },
  ];

  // ✅ Status badge color
  const getStatusStyle = (status) => {
    switch (status?.name?.toLowerCase()) {
      case "delivered":
        return "bg-emerald-100 text-emerald-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "processing":
        return "bg-blue-100 text-blue-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      case "shipped":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="lg:min-h-screen dp ">
      <title>Manage Account - Tekzo Dashboard</title>
      <div className="">
        <h1 className="text-2xl font-bold text-gray-800 mb-8">
          Manage My Account
        </h1>

        {/* Top Section: Profile and Address */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Profile Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-700">Profile</h2>
              <Link
                href={"/dashboard/edit-profile"}
                className="text-blue-600 hover:text-blue-700 flex items-center gap-1 text-sm font-medium"
              >
                <Edit2 size={14} /> Edit
              </Link>
            </div>
            <div className="space-y-1">
              <p className="font-medium text-gray-900">{user?.name}</p>
              <p className="text-gray-500 text-sm">{user?.email}</p>
              <p className="text-gray-500 text-sm">{user?.phone}</p>
            </div>
            <label className="mt-6 flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">
                Get notification for every offer & new collection
              </span>
            </label>
          </div>

          {/* Address Book Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-700">
                Address Book
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-2">
                  Default Shipping Address
                </p>
                <p className="text-sm font-medium text-gray-900">
                  {user?.name}
                </p>
                <p className="text-sm text-gray-500">
                  {
                    defaultShippingAndBillingAddress?.shippingAddress?.district
                      ?.name
                  }
                  -
                  {
                    defaultShippingAndBillingAddress?.shippingAddress?.area
                      ?.name
                  }
                  -{defaultShippingAndBillingAddress?.shippingAddress?.street}
                </p>
                <p className="text-sm text-gray-500">{user?.phone}</p>
              </div>
              <div className="border-l pl-4 border-gray-100">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-2">
                  Default Billing Address
                </p>
                <p className="text-sm font-medium text-gray-900">
                  {user?.name}
                </p>
                <p className="text-sm text-gray-500">
                  {
                    defaultShippingAndBillingAddress?.billingAddress?.district
                      ?.name
                  }
                  -
                  {defaultShippingAndBillingAddress?.billingAddress?.area?.name}
                  -{defaultShippingAndBillingAddress?.billingAddress?.street}
                </p>
                <p className="text-sm text-gray-500">{user?.phone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center text-center"
            >
              <div className="bg-gray-50 p-3 rounded-full mb-3">
                {stat.icon}
              </div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-700">
              Recent Orders
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">Order</th>
                  <th className="px-6 py-4 font-semibold">Placed On</th>
                  <th className="px-6 py-4 font-semibold">Qty</th>
                  <th className="px-6 py-4 font-semibold">Total</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders?.length === 0 ? (
                  // ✅ Empty state
                  <tr>
                    <td colSpan="5" className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center opacity-40">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                          <Package className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-gray-500 font-medium">
                          Nothing to show here
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  // ✅ Orders list
                  recentOrders?.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        <Link
                          href={`/dashboard/order-status/${order.id}`}
                          className="text-blue-500 hover:underline"
                        >
                          {order.invoice_number}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {order.created_at
                          ? new Date(order.created_at).toLocaleDateString(
                              "en-GB",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )
                          : "N/A"}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {order.total_item || 1}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        ৳{order.grand_total || 0}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${getStatusStyle(order.status)}`}
                        >
                          {order?.status?.name || "N/A"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="h-15"></div>
    </div>
  );
};

export default AccountDashboard;
