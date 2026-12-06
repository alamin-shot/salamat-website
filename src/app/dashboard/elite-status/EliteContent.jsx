"use client";

import Image from "next/image";
import { useState } from "react";
import { FiCheckCircle, FiLock } from "react-icons/fi";

const TIER_STYLES = [
  {
    color: "#cd7f32",
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
  },
  {
    color: "#9ca3af",
    gradient: "linear-gradient(135deg, #374151 0%, #6b7280 100%)",
  },
  {
    color: "#f59e0b",
    gradient: "linear-gradient(135deg, #78350f 0%, #d97706 100%)",
  },
  {
    color: "#e2e8f0",
    gradient: "linear-gradient(135deg, #1e293b 0%, #475569 100%)",
  },
  {
    color: "#a78bfa",
    gradient: "linear-gradient(135deg, #2e1065 0%, #7c3aed 100%)",
  },
];

export default function EliteContent({ user, tiers }) {
  const [activeId, setActiveId] = useState(
    user?.elite?.id ?? tiers?.[0]?.id ?? null,
  );

  const activeIndex = tiers.findIndex((t) => t.id === activeId);
  const activeTier = tiers[activeIndex] ?? tiers[0] ?? null;
  const activeStyle =
    TIER_STYLES[activeIndex % TIER_STYLES.length] ?? TIER_STYLES[0];

  const totalPoints = user?.total_points ?? 0;
  const requiredPoints = user?.elite?.point ?? 0;
  const progress =
    requiredPoints > 0
      ? Math.min(100, (totalPoints / requiredPoints) * 100)
      : 0;
  const pointsLeft = Math.max(0, requiredPoints - totalPoints);

  // History helpers
  const getHistoryEntry = (tierId) =>
    user?.elite_history?.find((h) => h.elite.id === tierId) ?? null;

  const getTierStatus = (tierId) => {
    const inHistory = !!getHistoryEntry(tierId);
    if (!inHistory) return "future";
    if (tierId === user?.elite?.id) return "current";
    return "unlocked";
  };

  const activeStatus = getTierStatus(activeId);
  const activeHistoryEntry = getHistoryEntry(activeId);
  const activeBenefits = activeHistoryEntry?.elite?.benefits ?? [];

  return (
    <div className="flex flex-col gap-6 dp">
      {/* ── Hero Banner ── */}
      <div className="bg-gradient-to-r from-zinc-600 to-[#1b1b1b] relative rounded-2xl overflow-hidden px-8 lg:px-10 py-10 lg:py-12 flex items-center justify-between">
        <div className="relative z-10">
          <h1 className="text-2xl lg:text-4xl font-black text-white leading-tight">
            {user?.elite?.status_name ?? "Prestigious Status"}
          </h1>
          <p className="text-gray-300 mt-1 text-sm">
            {user?.elite?.tagline ?? "Enjoy till your last penny hit!"}
          </p>
          <p className="mt-3 text-secondary font-bold text-lg">
            {totalPoints.toLocaleString()} Points
          </p>
        </div>
        <div className="relative z-10 shrink-0 opacity-90 drop-shadow-lg">
          <Image
            src="/dashboard/points.svg"
            alt="points"
            width={500}
            height={500}
            className="w-28 lg:w-36"
          />
        </div>
      </div>

      {/* ── Current Tier Progress ── */}
      {user?.elite && (
        <div className="bg-dark rounded-2xl p-5">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-500">
              <span className="font-bold text-gray-800">
                {totalPoints.toLocaleString()}
              </span>{" "}
              pts earned
            </span>
            <span className="text-gray-500">
              Goal:{" "}
              <span className="font-bold text-gray-800">
                {requiredPoints.toLocaleString()}
              </span>{" "}
              pts
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-[#18ac8f] to-[#f79904] transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs font-semibold text-secondary">
              {progress.toFixed(1)}% completed
            </span>
            {pointsLeft > 0 ? (
              <span className="text-xs text-gray-400">
                {pointsLeft.toLocaleString()} pts more to go
              </span>
            ) : (
              <span className="text-xs font-semibold text-secondary">
                ✓ Tier reached!
              </span>
            )}
          </div>
        </div>
      )}

      {/* ── Tier Tabs ── */}
      {tiers.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {tiers.map((tier, i) => {
            const isActive = activeId === tier.id;
            const status = getTierStatus(tier.id);
            const style = TIER_STYLES[i % TIER_STYLES.length];

            return (
              <button
                key={tier.id}
                onClick={() => setActiveId(tier.id)}
                className={`relative flex flex-col justify-center items-center rounded-2xl overflow-hidden px-5 py-5 lg:py-7 transition-all duration-300 ease-in-out border
                  ${isActive ? "shadow-lg scale-[1.02] border-transparent" : "bg-dark border-gray-100 hover:border-gray-200"}`}
                style={
                  !tier.banner
                    ? isActive
                      ? { background: style.gradient }
                      : {}
                    : {}
                }
              >
                {/* Banner background */}
                {tier.banner && (
                  <>
                    <Image
                      src={tier.banner}
                      alt={tier.status_name}
                      fill
                      className="object-cover"
                    />
                    <div
                      className={`absolute inset-0 transition-all duration-300 ${isActive ? "bg-black/65" : "bg-black/20"}`}
                    />
                  </>
                )}

                {/* Status badge */}
                {status === "unlocked" && (
                  <span className="absolute top-2 right-2 z-10 bg-secondary text-white text-[8px] px-1.5 py-0.5 rounded-full font-semibold">
                    ✓ Unlocked
                  </span>
                )}
                {status === "current" && (
                  <span className="absolute top-2 right-2 z-10 bg-orange-400 text-white text-[8px] px-1.5 py-0.5 rounded-full font-semibold">
                    Current
                  </span>
                )}
                {status === "future" && (
                  <FiLock
                    size={12}
                    className="absolute top-2 right-2 z-10 text-gray-300"
                  />
                )}

                {/* Logo */}
                {tier.logo && (
                  <div className="relative z-10 mb-2">
                    <Image
                      src={tier.logo}
                      alt={tier.status_name}
                      width={40}
                      height={40}
                      className="w-9 h-9 object-contain rounded-lg bg-white/20 p-1"
                    />
                  </div>
                )}

                <p
                  className={`relative z-10 text-base lg:text-xl font-semibold transition-colors duration-300 ${tier.banner || isActive ? "text-white" : "text-gray-600"}`}
                >
                  {tier.status_name}
                </p>
                <p
                  className={`relative z-10 text-xs mt-0.5 transition-colors duration-300 ${tier.banner || isActive ? "text-gray-300" : "text-gray-500"}`}
                >
                  {tier.tagline}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* ── Benefits Section ── */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Get The{" "}
          <span style={{ color: activeStyle.color }}>
            {activeTier?.status_name ?? ""}
          </span>{" "}
          Benefits
        </h2>

        {/* Unlocked tier — show benefits with check icons */}
        {activeStatus === "unlocked" && activeBenefits.length > 0 && (
          <div className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden">
            {activeBenefits.map((benefit, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 px-5 py-4 hover:bg-white transition-colors
                  ${i !== activeBenefits.length - 1 ? "border-b border-gray-200" : ""}`}
              >
                <FiCheckCircle
                  size={18}
                  className="shrink-0"
                  style={{ color: activeStyle.color }}
                />
                <p className="text-sm text-gray-700 font-medium">
                  {benefit.title}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Current tier — show benefits with lock icons */}
        {activeStatus === "current" && activeBenefits.length > 0 && (
          <div className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden">
            {activeBenefits.map((benefit, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 px-5 py-4 hover:bg-white transition-colors
                  ${i !== activeBenefits.length - 1 ? "border-b border-gray-200" : ""}`}
              >
                {benefit.available ? (
                  <FiCheckCircle
                    size={18}
                    className="shrink-0"
                    style={{ color: activeStyle.color }}
                  />
                ) : (
                  <FiLock size={16} className="shrink-0 text-gray-400" />
                )}
                <p
                  className={`text-sm ${benefit.available ? "text-gray-700 font-medium" : "text-gray-400"}`}
                >
                  {benefit.title}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Future tier — show points needed */}
        {activeStatus === "future" && (
          <div className="bg-gray-50 rounded-2xl border border-gray-100 p-8 text-center">
            <FiLock size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm font-semibold text-gray-500">
              Earn{" "}
              <span style={{ color: activeStyle.color }} className="font-bold">
                {(activeTier?.point ?? 0).toLocaleString()} points
              </span>{" "}
              to unlock {activeTier?.status_name} benefits
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {Math.max(
                0,
                (activeTier?.point ?? 0) - totalPoints,
              ).toLocaleString()}{" "}
              more points needed
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
