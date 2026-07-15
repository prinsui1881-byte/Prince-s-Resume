import React from "react";
import { Instagram, Linkedin, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white mt-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="text-lg font-semibold">Princeraj Nadar</span>

        <div className="flex items-center gap-4">
          <a
            href="#"
            aria-label="Instagram"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-fuchsia-500 hover:to-amber-400 transition-all"
          >
            <Instagram size={16} />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-600 transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="#"
            aria-label="Facebook"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition-colors"
          >
            <Facebook size={16} />
          </a>
        </div>

        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} Princeraj Nadar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}