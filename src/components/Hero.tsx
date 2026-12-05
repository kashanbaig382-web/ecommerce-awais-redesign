
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/ecommercewithawais/",
    Icon: FaInstagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/p/Ecommerce-With-Awais-100090006453714/",
    Icon: FaFacebookF,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@ecommercewithawais",
    Icon: FaTiktok,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@ecommercewithawais",
    Icon: FaYoutube,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#080808] text-white overflow-hidden flex items-center pt-36 pb-20"
    >
      {/* Background Texture */}
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "url('https://www.transparenttextures.com/patterns/asfalt-dark.png')",
        }}
      />

      {/* Orange Ambient Light */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#F58B1F]/[0.07] blur-[150px] rounded-full pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-[1750px] mx-auto px-6 lg:px-[4%] w-full grid lg:grid-cols-[1.5fr_0.9fr] gap-12 xl:gap-20 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* Founder Label */}
          <div className="inline-flex items-center gap-3 border border-[#F58B1F]/50 bg-[#F58B1F]/[0.07] text-[#F58B1F] rounded-full px-6 py-3 mb-9">
            <span className="w-2 h-2 bg-[#F58B1F] rounded-full animate-pulse" />

            <span className="text-sm sm:text-base font-semibold">
              Meet The Founder
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-[58px] xl:text-[65px] font-bold leading-[1.12] tracking-tight max-w-4xl">
            Build An E-Commerce Business That Goes Beyond Sales.
          </h1>

          {/* Description */}
          <p className="mt-7 text-gray-400 text-base sm:text-lg leading-8 max-w-4xl">
            From launching your first store to scaling an established
            brand, get practical guidance built around your goals,
            challenges, and next opportunities.
          </p>

          {/* CTA */}
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-3 mt-9 bg-[#F58B1F] text-black px-7 sm:px-8 py-4 sm:py-5 rounded-full font-bold text-sm sm:text-base hover:bg-white transition-all duration-300 hover:-translate-y-1"
          >
            Discuss Your Business With Awais

            <ArrowUpRight
              size={21}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </a>

          {/* Social Media */}
          <div className="mt-9">
            <p className="text-gray-500 text-[10px] font-bold tracking-[3px] mb-4">
              FOLLOW AWAIS
            </p>

            <div className="flex items-center gap-3">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Awais on ${name}`}
                  title={name}
                  className="w-11 h-11 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.04] text-white hover:bg-[#F58B1F] hover:border-[#F58B1F] hover:text-black hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

        </motion.div>

        {/* RIGHT FOUNDER IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative w-full max-w-[650px] mx-auto"
        >

          {/* Outer Border */}
          <div className="absolute -inset-3 border border-white/10 rounded-[38px]" />

          {/* Founder Image */}
          <div className="relative overflow-hidden rounded-[30px] border border-white/10">

            <Image
              src="/images/founder.png"
              alt="Awais Sarfraz - Founder of Ecommerce With Awais"
              width={900}
              height={1100}
              priority
              className="w-full h-[420px] sm:h-[520px] lg:h-[580px] object-cover object-center"
            />

            {/* Image Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* Founder Information */}
            <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8">

              <p className="text-[#F58B1F] text-xs font-bold tracking-[3px] uppercase">
                Founder
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                Awais Sarfraz
              </h2>

              <p className="text-gray-300 text-sm sm:text-base mt-2">
                E-Commerce Entrepreneur & Mentor
              </p>

            </div>
          </div>

          {/* Decorative Orange Element */}
          <div className="absolute -top-5 -right-5 w-16 h-16 bg-[#F58B1F] rounded-2xl -z-10" />

          <div className="absolute -bottom-5 -left-5 w-24 h-24 border border-[#F58B1F]/40 rounded-full -z-10" />

        </motion.div>

      </div>
    </section>
  );
}
