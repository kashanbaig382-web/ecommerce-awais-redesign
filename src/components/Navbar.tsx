
"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Platforms", href: "#platforms" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="ewa-navbar-fixed">
      <nav
        style={{ maxWidth: "1450px", width: "100%" }}
        className="mx-auto h-[75px] px-6 md:px-10 flex items-center justify-between rounded-full bg-[#111111] border border-white/15 shadow-2xl"
      >
        <a href="#home" className="relative w-[145px] h-[60px] shrink-0">
          <Image
            src="/logo.png"
            alt="E-Commerce With Awais"
            fill
            priority
            sizes="145px"
            className="object-contain"
          />
        </a>

        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{ color: "#ffffff" }}
              className="text-sm font-semibold hover:!text-[#F58B1F] transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden lg:inline-flex items-center gap-2 bg-[#F58B1F] text-black px-7 py-3.5 rounded-full font-bold hover:bg-white transition-all"
        >
          Let's Talk
          <ArrowUpRight size={18} />
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden w-11 h-11 rounded-full bg-[#F58B1F] text-black flex items-center justify-center"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        {open && (
          <div className="absolute top-[95px] left-0 w-full rounded-3xl bg-[#111111] border border-white/15 p-6 shadow-2xl lg:hidden">
            <div className="flex flex-col gap-6">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{ color: "#ffffff" }}
                  className="font-semibold hover:!text-[#F58B1F]"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="bg-[#F58B1F] text-black text-center font-bold p-3 rounded-full"
              >
                Let's Talk
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
