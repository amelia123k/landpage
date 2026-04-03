"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Healthcare", href: "#", active: true },
  { label: "Medicines & Health Devices", href: "#" },
  { label: "Services", href: "#" },
  { label: "About Us", href: "#" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      {/* Main bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-lg font-semibold text-gray-900">
          MSFT <span className="text-teal-500">Pro</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map(({ label, href, active }) => (
            <li key={label}>
              <Link
                href={href}
                className={`text-sm pb-0.5 transition-colors ${
                  active
                    ? "text-teal-500 border-b-2 border-teal-500 font-medium"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-3">
          <span className="text-xs text-gray-500">
            Call{" "}
            <strong className="text-teal-600 font-medium">1800 425 3800</strong>{" "}
            or
          </span>
          <button className="bg-teal-500 hover:bg-teal-600 transition-colors text-white text-sm font-medium px-5 py-2 rounded-full">
            Consult Online
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-0.5 bg-gray-600 transition-transform ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-5 h-0.5 bg-gray-600 transition-opacity ${mobileOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-5 h-0.5 bg-gray-600 transition-transform ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 px-4 py-4 flex flex-col gap-3 bg-white">
          {navLinks.map(({ label, href, active }) => (
            <Link
              key={label}
              href={href}
              className={`text-sm py-1 ${active ? "text-teal-500 font-medium" : "text-gray-600"}`}
            >
              {label}
            </Link>
          ))}
          <p className="text-xs text-gray-500 mt-1">
            Call <strong className="text-teal-600">1800 425 3800</strong>
          </p>
          <button className="w-full bg-teal-500 text-white text-sm font-medium py-2.5 rounded-full mt-1">
            Consult Online
          </button>
        </div>
      )}
    </nav>
  );
}
