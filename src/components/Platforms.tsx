
"use client";

import { motion } from "framer-motion";
import {
  ShoppingBag,
  Store,
  Package,
  CreditCard,
  ArrowUpRight,
} from "lucide-react";

const platforms = [
  {
    number: "01",
    name: "Amazon",
    category: "GLOBAL MARKETPLACE",
    description:
      "Build, manage and grow your Amazon business with product research, listing optimization and marketplace guidance.",
    icon: ShoppingBag,
  },
  {
    number: "02",
    name: "eBay",
    category: "ONLINE MARKETPLACE",
    description:
      "Get support with seller account guidance, product research, store setup and optimized listings.",
    icon: Store,
  },
  {
    number: "03",
    name: "Walmart",
    category: "RETAIL MARKETPLACE",
    description:
      "Explore Walmart marketplace opportunities with store preparation and operational guidance.",
    icon: Package,
  },
  {
    number: "04",
    name: "Payment Gateways",
    category: "PAYMENT SOLUTIONS",
    description:
      "Find suitable payment options for your business location, company structure and target market.",
    icon: CreditCard,
  },
];

export default function Platforms() {
  return (
    <section
      id="platforms"
      className="bg-[#080808] text-white py-28 lg:py-36 relative overflow-hidden"
    >
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[#F58B1F]/[0.07] blur-[140px] rounded-full" />

      <div className="relative z-10 max-w-[1450px] mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-[2px] bg-[#F58B1F]" />
              <span className="text-[#F58B1F] text-sm font-bold tracking-[3px] uppercase">
                Our Expertise
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
              Explore Our
              <br />
              <span className="text-[#F58B1F]">
                Platforms.
              </span>
            </h2>
          </div>

          <p className="text-gray-400 text-base sm:text-lg leading-8 max-w-lg">
            From global marketplaces to international payment
            solutions, get the guidance you need to build
            and grow your e-commerce business.
          </p>
        </motion.div>

        {/* Platform Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {platforms.map((platform, index) => {
            const Icon = platform.icon;

            return (
              <motion.div
                key={platform.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group relative bg-[#151515] border border-white/10 rounded-[28px] p-7 min-h-[340px] flex flex-col hover:border-[#F58B1F]/60 hover:-translate-y-2 transition-all duration-500"
              >

                {/* Number */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm font-bold">
                    / {platform.number}
                  </span>

                  <div className="w-12 h-12 rounded-xl bg-[#F58B1F]/10 flex items-center justify-center group-hover:bg-[#F58B1F] transition-all duration-300">
                    <Icon
                      size={24}
                      className="text-[#F58B1F] group-hover:text-black transition-colors"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="mt-12">
                  <p className="text-[#F58B1F] text-[10px] font-bold tracking-[2px]">
                    {platform.category}
                  </p>

                  <h3 className="text-2xl font-bold mt-3">
                    {platform.name}
                  </h3>

                  <p className="text-gray-400 text-sm leading-7 mt-4">
                    {platform.description}
                  </p>
                </div>

                {/* Bottom */}
                <a
                  href="#contact"
                  className="mt-auto pt-7 flex items-center justify-between text-sm font-semibold group/link"
                >
                  <span className="group-hover:text-[#F58B1F] transition-colors">
                    Explore Service
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="text-[#F58B1F] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </a>

                <div className="absolute bottom-0 left-7 right-7 h-[2px] bg-[#F58B1F] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

              </motion.div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10 pt-9">
          <p className="text-gray-400 text-sm">
            Not sure which platform is right for your business?
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-[#F58B1F] text-black px-7 py-4 rounded-full font-bold hover:bg-white transition-all"
          >
            Get Expert Guidance
            <ArrowUpRight size={19} />
          </a>
        </div>

      </div>
    </section>
  );
}
