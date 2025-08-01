import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#00477B] text-white py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        {/* Left */}
        <div className="text-lg font-semibold mb-4 md:mb-0">
          Spectra<span className="text-[#50D6FE]">.</span>
        </div>

        {/* Links */}
        <div className="flex gap-6 text-sm">
          <a href="#features" className="hover:text-[#50D6FE] transition">Features</a>
          <a href="#cli" className="hover:text-[#50D6FE] transition">CLI</a>
          <a href="#pricing" className="hover:text-[#50D6FE] transition">Pricing</a>
          <a href="#docs" className="hover:text-[#50D6FE] transition">Docs</a>
        </div>

        {/* Copyright */}
        <div className="text-sm mt-4 md:mt-0 text-gray-300">
          © {year} Binary. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
