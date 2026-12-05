"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/accompagnements", label: "Accompagnements" },
    { href: "/fonctionnement-tarifs", label: "Tarifs" },
    { href: "/association", label: "L'association" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
		  <div className="text-xs text-brand-gray">Collège & Lycée · Strasbourg</div>
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">É</span>
            </div>
            <div>
              <div className="font-serif font-bold text-xl text-brand-ink">Élan au Carré</div>
              <div className="text-xs text-brand-gray">Mathématiques · Strasbourg</div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-brand-ink hover:text-brand-blue transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/preinscription" className="btn-secondary">
              Préinscription
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-brand-ink"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-3 text-brand-ink hover:text-brand-blue font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/preinscription"
              className="block mt-4 btn-secondary text-center"
              onClick={() => setIsOpen(false)}
            >
              Préinscription
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}