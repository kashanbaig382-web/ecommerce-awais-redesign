
"use client";

import { motion } from "framer-motion";
import {
  Building2,
  ShoppingBag,
  Monitor,
  Megaphone,
  CreditCard,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "USA & UK Company Formation",
    description:
      "Get guidance on business formation, company structures and preparing your business for international e-commerce.",
    icon: Building2,
  },
  {
    number: "02",
    title: "Marketplace Management",
    description:
      "Amazon, eBay, Walmart and Etsy account guidance, product research, listing optimization and store operations.",
    icon: ShoppingBag,
  },
  {
    number: "03",
    title: "Shopify & Website Development",
    description:
      "Build professional, responsive online stores designed around your products, customers and business goals.",
    icon: Monitor,
  },
  {
    number: "04",
    title: "Digital Marketing",
    description:
      "Develop digital marketing strategies to improve brand visibility, audience reach and business growth.",
    icon: Megaphone,
  },
  {
    number: "05",
    title: "Payment Gateway Consultation",
    description:
      "Explore payment solutions based on your business location, company structure and target market.",
    icon: CreditCard,
  },
  {
    number: "06",
    title: "E-Commerce Training",
    description:
      "Practical learning and one-to-one guidance for beginners, existing sellers and growing business teams.",
    icon: GraduationCap,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#F5F3EF] text-black py-28 lg:py-36"
    >
      <div className="max-w-[1450px] mx-auto px-6 lg:px-12">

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
                What We Do
              </span>
            </div>

            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
              Solutions For
              <br />
              <span className="text-[#F58B1F]">
                Every Stage.
              </span>
            </h2>
          </div>

          <p className="text-gray-600 text-base sm:text-lg leading-8 max-w-lg">
            Whether you're starting your first online business
            or expanding an existing operation, get practical
            support to move forward.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="group relative bg-white border border-black/[0.06] rounded-[28px] p-8 min-h-[330px] flex flex-col overflow-hidden hover:bg-[#080808] hover:text-white transition-all duration-500"
              >

                {/* Top */}
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm font-bold">
                    / {service.number}
                  </span>

                  <div className="w-14 h-14 rounded-2xl bg-[#F58B1F]/10 flex items-center justify-center group-hover:bg-[#F58B1F] transition-all duration-300">
                    <Icon
                      size={27}
                      className="text-[#F58B1F] group-hover:text-black transition-colors"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="mt-10">
                  <h3 className="text-2xl font-bold leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-gray-500 group-hover:text-gray-400 mt-4 leading-7 text-sm">
                    {service.description}
                  </p>
                </div>

                {/* Link */}
                <a
                  href="#contact"
                  className="mt-auto pt-8 flex items-center justify-between font-bold text-sm"
                >
                  <span className="group-hover:text-[#F58B1F] transition-colors">
                    Discuss This Service
                  </span>

                  <ArrowUpRight
                    size={21}
                    className="text-[#F58B1F] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </a>

                <div className="absolute bottom-0 left-8 right-8 h-[3px] bg-[#F58B1F] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

              </motion.div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 bg-[#080808] rounded-[30px] p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-7">

          <div>
            <p className="text-[#F58B1F] text-xs font-bold tracking-[3px] uppercase">
              Let's Build Something
            </p>

            <h3 className="text-white text-3xl sm:text-4xl font-bold mt-3">
              Have a business idea?
            </h3>

            <p className="text-gray-400 mt-3">
              Let's discuss the right solution for your goals.
            </p>
          </div>

          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-3 bg-[#F58B1F] text-black px-8 py-4 rounded-full font-bold hover:bg-white transition-all"
          >
            Let's Talk
            <ArrowUpRight size={20} />
          </a>

        </div>

      </div>
    </section>
  );
}
