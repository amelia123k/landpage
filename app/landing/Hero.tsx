
"use client";

import { useState } from "react";
import Image from "next/image";

const tabs = [
  { id: "call", label: "Call Doctor", sub: "Quick Consult via Call" },
  { id: "book", label: "Book Appointment", sub: "Long established fact that" },
  {
    id: "checkup",
    label: "Quick Health Checkup",
    sub: "Contrary to popular belief",
  },
];

const inputLabels: Record<string, string> = {
  call: "I need to call for",
  book: "I need to book for",
  checkup: "I need a checkup for",
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState("call");

  return (
    <section className="relative w-full h-72 sm:h-96 flex items-end justify-center overflow-visible">
      {/* ── Hero background image ── */}
      {/* Replace the src below with your own photo */}
      <div className="absolute inset-0">
        <Image
          src="/doc.jpeg" // ← swap your image here
          alt="Doctor"
          fill
          className="object-cover object-top"
          priority
        />
        {/* subtle dark overlay so the card pops */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* ── Floating card ── */}
      <div className="relative z-10 w-[92%] max-w-2xl bg-white rounded-2xl shadow-xl translate-y-10">
        {/* Tabs */}
        <div className="flex border-b border-gray-100">
          {tabs.map(({ id, label, sub }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 py-4 px-2 text-center transition-colors group`}
            >
              <span
                className={`block text-sm font-medium transition-colors ${
                  activeTab === id
                    ? "text-teal-500"
                    : "text-gray-700 group-hover:text-gray-900"
                }`}
              >
                {label}
              </span>
              <span className="block text-[11px] text-gray-400 mt-0.5">
                {sub}
              </span>
              {/* active underline */}
              <span
                className={`block mt-3 h-0.5 rounded-full transition-colors ${
                  activeTab === id ? "bg-teal-500" : "bg-transparent"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Input row */}
        <div className="flex items-center gap-3 px-6 py-5">
          <span className="text-sm text-gray-500 whitespace-nowrap">
            {inputLabels[activeTab]}
          </span>
          <div className="flex-1" />
          <button className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-full">
            Select the Reason
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
