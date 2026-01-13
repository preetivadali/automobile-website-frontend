"use client";

import { useState } from "react";
import Link from "next/link";

const menuItems = [
  { name: "Models", href: "/models" },
  { name: "Technology", href: "/technology" },
  { name: "Experience", href: "/experience" },
  { name: "Pricing", href: "/pricing" },
  { name: "Test Drive", href: "/test-drive" },
  { name: "Support", href: "/support" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function BurgerMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Burger Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-6 left-6 z-50 flex flex-col gap-1.5"
        aria-label="Open menu"
      >
        <span
          className={`h-0.5 w-7 bg-white transition-transform duration-300 ${
            open ? "rotate-45 translate-y-2" : ""
          }`}
        />
        <span
          className={`h-0.5 w-7 bg-white transition-opacity duration-300 ${
            open ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`h-0.5 w-7 bg-white transition-transform duration-300 ${
            open ? "-rotate-45 -translate-y-2" : ""
          }`}
        />
      </button>

      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Side Menu */}
      <aside
        className={`fixed top-0 left-0 z-40 h-full w-72 bg-black px-8 py-24 text-white transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="flex flex-col space-y-6">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-lg font-medium text-gray-300 transition-all duration-200 hover:text-white hover:translate-x-2"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
