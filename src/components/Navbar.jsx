import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  const links = [
    { name: "Features", href: "#features" },
    { name: "CLI", href: "#cli" },
    { name: "Pricing", href: "#pricing" },
    { name: "Docs", href: "#docs" },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-[#00477B]">
          Spectra<span className="text-[#50D6FE]">.</span>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          {links.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="hover:text-[#00477B] transition">
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href="/auth"
            className="bg-[#50D6FE] text-[#00477B] font-semibold px-5 py-2 rounded-xl shadow hover:shadow-lg transition"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu */}
        <button
          className="md:hidden text-gray-700"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-4">
          <ul className="space-y-4 text-gray-700 font-medium">
            {links.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="block hover:text-[#00477B]">
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/auth"
                className="inline-block mt-2 bg-[#50D6FE] text-[#00477B] font-semibold px-5 py-2 rounded-xl shadow hover:shadow-lg transition"
              >
                Get Started
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
