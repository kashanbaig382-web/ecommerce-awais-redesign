
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Target,
  Lightbulb,
  TrendingUp,
} from "lucide-react";

const focusAreas = [
  {
    number: "01",
    icon: Target,
    title: "Practical Experience",
    description:
      "Real-world guidance for starting and managing e-commerce businesses.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Smart Strategy",
    description:
      "Clear direction, product research and business decisions.",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Sustainable Growth",
    description:
      "Building scalable businesses with long-term opportunities.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#F5F3EF] text-black py-28 lg:py-36 overflow-hidden"
    >
      <div className="max-w-[1450px] mx-auto px-6 lg:px-12">

        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="w-10 h-[2px] bg-[#F58B1F]" />
          <span className="text-[#F58B1F] font-bold text-sm tracking-[3px] uppercase">
            Dive Into Our Story
          </span>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-start">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-5xl sm:text-6xl lg:text-[76px] font-bold leading-[1.05] tracking-tight">
              More Than
              <br />
              Just <span className="text-[#F58B1F]">Sales.</span>
              <br />
              A Bigger
              <br />
              <span className="text-[#F58B1F]">Vision.</span>
            </h2>

            <div className="mt-10 flex items-center gap-4">
              <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center text-[#F58B1F]">
                <ArrowUpRight size={25} />
              </div>

              <p className="font-semibold text-sm">
                Building Businesses.
                <br />
                Creating Opportunities.
              </p>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="pt-2"
          >
            <p className="text-xl sm:text-2xl leading-relaxed font-semibold">
              E-Commerce With Awais is built around one simple vision —
              helping people turn e-commerce opportunities into real,
              scalable businesses.
            </p>

            <p className="text-gray-600 leading-8 mt-7 text-base sm:text-lg">
              From Amazon selling and product research to store growth
              and long-term strategy, we share practical experience,
              proven processes and hands-on guidance for aspiring
              entrepreneurs.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 mt-9 text-black font-bold border-b-2 border-[#F58B1F] pb-2 hover:text-[#F58B1F] transition"
            >
              Discover Our Approach
              <ArrowUpRight size={19} />
            </a>
          </motion.div>

        </div>

        {/* Focus Areas */}
        <div className="grid md:grid-cols-3 gap-5 mt-24">

          {focusAreas.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="group bg-white border border-black/5 rounded-3xl p-8 hover:bg-black hover:text-white transition-all duration-500"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[#F58B1F] text-sm font-bold">
                    {item.number}
                  </span>

                  <Icon
                    size={27}
                    className="text-[#F58B1F]"
                  />
                </div>

                <h3 className="text-2xl font-bold mt-12">
                  {item.title}
                </h3>

                <p className="text-gray-500 group-hover:text-gray-400 mt-4 leading-7">
                  {item.description}
                </p>

                <div className="w-12 h-[3px] bg-[#F58B1F] mt-8 group-hover:w-full transition-all duration-500" />

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
