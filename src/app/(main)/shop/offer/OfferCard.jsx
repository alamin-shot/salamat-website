"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";

function useCountdown(endAt) {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const getRemaining = () =>
      Math.max(0, Math.floor((new Date(endAt) - Date.now()) / 1000));
    setTotal(getRemaining());
    const id = setInterval(() => setTotal((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [endAt]);

  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    mins: Math.floor((total % 3600) / 60),
    secs: total % 60,
  };
}

function TimeUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center w-full">
      <div className="border border-gray-300 rounded-lg px-3 py-2 min-w-[52px] text-center ">
        <span className="text-2xl font-bold text-gray-900 tabular-nums leading-none">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-[11px] text-gray-500 mt-1 uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}

function Divider() {
  return (
    <span className="text-gray-300 text-2xl font-light pb-5 self-end">|</span>
  );
}

function OfferCardItem({ deal }) {
  const time = useCountdown(deal.end_at);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col">
      <div className="relative w-full aspect-4/3">
        <Image
          src={deal.banner}
          alt={deal.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-col flex-1 px-5 pt-4 pb-5 gap-4">
        <h2 className="text-[17px] font-semibold text-gray-900 text-center leading-snug">
          {deal.title}
        </h2>

        <div className="flex items-start justify-start gap-3">
          <TimeUnit value={time.days} label="DAY" />
          <Divider />
          <TimeUnit value={time.hours} label="HRS" />
          <Divider />
          <TimeUnit value={time.mins} label="MIN" />
          <Divider />
          <TimeUnit value={time.secs} label="SEC" />
        </div>

        <PreFetchLink
          href={`/shop/offer/${deal.slug}`}
          className="w-full bg-primary hover:bg-orange-600 active:bg-orange-700 text-white text-base font-medium py-3 rounded-xl transition-colors duration-150 text-center"
        >
          View Details
        </PreFetchLink>
      </div>
    </div>
  );
}

export default function OfferCard({ offers = [] }) {
  return (
    <section className="bg-white">
      <h2 className="text-3xl lg:text-4xl text-[#4a4a4a] mb-6 lg:mb-12">
        Latest Offers
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 my-gap">
        {offers.map((deal) => (
          <OfferCardItem key={deal.id} deal={deal} />
        ))}
      </div>
    </section>
  );
}
