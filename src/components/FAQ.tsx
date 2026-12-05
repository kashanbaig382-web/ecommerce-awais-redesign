
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, ArrowUpRight } from "lucide-react";

const questions = [
  {
    question: "What e-commerce services do you provide?",
    answer:
      "We provide USA and UK company formation support, Amazon, eBay and Walmart marketplace services, Shopify and WordPress development, digital marketing, payment gateway consultation and practical e-commerce training.",
  },
  {
    question: "Can you help me start an online business from Pakistan?",
    answer:
      "Yes. We guide founders through business planning, suitable company structures, marketplace preparation, store development and practical launch steps for international e-commerce.",
  },
  {
    question: "Do you provide Amazon seller account setup and management?",
    answer:
      "Yes. Our Amazon support can cover seller account preparation, product research, listing optimization, FBA guidance, PPC coordination, store management and growth planning.",
  },
  {
    question: "What is included in your eBay services?",
    answer:
      "Our eBay services include seller account guidance, product and competitor research, optimized listings, store setup, operational support and strategies designed to improve visibility and conversions.",
  },
  {
    question: "Can you build a Shopify or WordPress store?",
    answer:
      "Yes. We create responsive Shopify and WordPress websites with clear navigation, product structure, payment integration guidance and an experience designed around your business goals.",
  },
  {
    question: "Do you guarantee account approval or sales?",
    answer:
      "No. Marketplace, banking and payment providers make their own decisions. We focus on proper preparation, reducing avoidable errors and providing practical guidance.",
  },
  {
    question: "Do you offer one-to-one consultation and training?",
    answer:
      "Yes. Consultation and training are available for beginners, existing sellers and teams that need practical guidance on marketplaces, store operations, product strategy and advertising.",
  },
  {
    question: "How can I request a quote?",
    answer:
      "Contact our team with your required service, business stage, estimated budget and project details. We can review your requirements and recommend the appropriate next step.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-white text-black py-28 lg:py-36"
    >
      <div className="max-w-[1450px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-16 lg:gap-24">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-7">
              <span className="w-10 h-[2px] bg-[#F58B1F]" />

              <span className="text-[#F58B1F] text-sm font-bold tracking-[3px] uppercase">
                Got Questions?
              </span>
            </div>

            <h2 className="text-5xl sm:text-6xl lg:text-[68px] font-bold leading-[1.08]">
              Clear Answers
              <br />
              <span className="text-[#F58B1F]">
                Before You
              </span>
              <br />
              Get Started.
            </h2>

            <p className="text-gray-500 leading-8 mt-7 max-w-md">
              Find answers to common questions about our
              e-commerce consulting, marketplace services
              and business solutions.
            </p>

            {/* Fixed CTA Button */}
            <a
              href="#contact"
              className="faq-contact-button"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                marginTop: "32px",
                padding: "17px 28px",
                backgroundColor: "#080808",
                color: "#ffffff",
                borderRadius: "999px",
                fontSize: "15px",
                fontWeight: 700,
                textDecoration: "none",
                lineHeight: 1.4,
                minHeight: "56px",
                width: "auto",
                maxWidth: "100%",
                whiteSpace: "nowrap",
                transition: "all 0.3s ease",
              }}
            >
              <MessageCircle
                size={19}
                color="#ffffff"
                style={{ flexShrink: 0 }}
              />

              <span style={{ color: "#ffffff" }}>
                Ask Us Anything
              </span>

              <ArrowUpRight
                size={17}
                color="#F58B1F"
                style={{ flexShrink: 0 }}
              />
            </a>
          </motion.div>

          {/* Right Accordion */}
          <div className="border-t border-black/10">
            {questions.map((item, index) => {
              const isOpen = active === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="border-b border-black/10"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActive(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-5 py-6 text-left"
                  >
                    <span
                      className={`text-base sm:text-lg font-bold transition-colors ${
                        isOpen
                          ? "text-[#F58B1F]"
                          : "text-black"
                      }`}
                    >
                      {item.question}
                    </span>

                    <span className="shrink-0 w-9 h-9 rounded-full bg-[#F5F3EF] flex items-center justify-center text-[#F58B1F]">
                      {isOpen ? (
                        <Minus size={19} />
                      ) : (
                        <Plus size={19} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-gray-500 leading-8 text-sm sm:text-base pb-7 pr-10">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
