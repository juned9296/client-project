"use client";
import { useRouter } from "next/navigation";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Our Story", href: "/our-story" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact", href: "/contact" },
  ];
  const router = useRouter();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-slate-950/95 backdrop-blur-md border-b border-slate-800/50 shadow-2xl shadow-slate-900/20"
          : "bg-slate-950/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link
            href="/"
            className="flex items-center space-x-3 group cursor-pointer"
          >
            <div className="relative w-12 h-12 bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-xl shadow-orange-500/30 group-hover:shadow-orange-500/50 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
              <div className="w-6 h-6 bg-white rounded-lg transform rotate-45 group-hover:rotate-90 transition-transform duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-orange-300 to-orange-500 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500"></div>
            </div>
            <span className="text-2xl font-bold text-white group-hover:text-orange-400 transition-all duration-500 tracking-tight">
              WebXSys
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-6 py-3 rounded-xl transition-all duration-300 group ${
                  pathname === item.href
                    ? "text-white bg-orange-500/20 border border-orange-500/30"
                    : "text-gray-100 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                {item.name}
                <span
                  className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-orange-400 to-orange-600 transition-all duration-300 ${
                    pathname === item.href ? "w-8" : "w-0 group-hover:w-8"
                  }`}
                ></span>
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button
              onClick={() => router.push("/contact")}
              className="group relative bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 hover:from-orange-600 hover:via-orange-700 hover:to-orange-800 text-white px-8 py-4 rounded-2xl font-semibold shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-500 hover:scale-105 transform overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></span>
              <span className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500"></span>
              <span className="relative flex items-center">
                <span className="mr-3 text-lg transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
                Get Started
              </span>
            </Button>
          </div>

          <button
            className="md:hidden relative p-3 rounded-xl hover:bg-slate-800/50 transition-all duration-300 group"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="relative w-6 h-6">
              <Menu
                size={24}
                className={`absolute inset-0 text-white transition-all duration-500 ${
                  isMenuOpen
                    ? "opacity-0 rotate-180 scale-75"
                    : "opacity-100 rotate-0 scale-100"
                }`}
              />
              <X
                size={24}
                className={`absolute inset-0 text-orange-400 transition-all duration-500 ${
                  isMenuOpen
                    ? "opacity-100 rotate-0 scale-100"
                    : "opacity-0 -rotate-180 scale-75"
                }`}
              />
            </div>
          </button>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-8 border-t border-slate-800/50">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-4 rounded-xl transition-all duration-500 transform ${
                    isMenuOpen
                      ? "translate-x-0 opacity-100"
                      : "translate-x-8 opacity-0"
                  } ${
                    pathname === item.href
                      ? "text-white bg-orange-500/20 border border-orange-500/30"
                      : "text-gray-100 hover:text-orange-400 hover:bg-slate-800/50"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div
                className={`pt-4 transform transition-all duration-500 ${
                  isMenuOpen
                    ? "translate-x-0 opacity-100"
                    : "translate-x-8 opacity-0"
                }`}
                style={{ transitionDelay: "400ms" }}
              >
                <Button
                  onClick={() => router.push("/contact")}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 hover:scale-105 transform"
                >
                  <span className="mr-3 text-lg">→</span>
                  Get Started
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
