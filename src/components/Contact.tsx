
"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    stage: "",
    budget: "",
    details: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `
Hello E-Commerce With Awais!

Name: ${form.name}
WhatsApp: ${form.phone}
Email: ${form.email}
Service Required: ${form.service}
Business Stage: ${form.stage}
Estimated Budget: ${form.budget}

Project Details:
${form.details}
    `;

    window.open(
      `https://wa.me/923002502959?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-info">
          <span className="contact-eyebrow">EWA / LET'S CONNECT</span>

          <h2>
            Let's build
            <br />
            something <span>great.</span>
          </h2>

          <p className="contact-description">
            Have a business idea or looking to grow your e-commerce
            business? Tell us about your goals. Let's discuss how
            we can help.
          </p>

          <div className="contact-details">
            <a href="mailto:info@ecommercewithawais.com">
              <span>Email us</span>
              <strong>info@ecommercewithawais.com ↗</strong>
            </a>

            <a href="tel:03002502959">
              <span>Call us</span>
              <strong>0300 2502959 ↗</strong>
            </a>

            <div>
              <span>Visit us</span>
              <strong>
                392 Wafaqi Colony Rd, Johar Town,
                Lahore, Pakistan
              </strong>
            </div>
          </div>

          <div className="contact-note">
            <span className="contact-note-dot" />
            We typically respond as soon as possible.
          </div>
        </div>

        <div className="contact-form-card">
          <div className="form-heading">
            <span>01 — YOUR PROJECT</span>
            <h3>Get a free consultation</h3>
            <p>Share your requirements and let's get started.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <label>
                Full Name *
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </label>

              <label>
                WhatsApp Number *
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+92 300 0000000"
                  required
                />
              </label>

              <label className="full-width">
                Email Address *
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                Service Required *
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option>Amazon Services</option>
                  <option>eBay Services</option>
                  <option>Walmart Services</option>
                  <option>Shopify Development</option>
                  <option>Company Formation</option>
                  <option>Payment Gateway</option>
                  <option>Digital Marketing</option>
                  <option>E-Commerce Training</option>
                  <option>Other</option>
                </select>
              </label>

              <label>
                Business Stage
                <select
                  name="stage"
                  value={form.stage}
                  onChange={handleChange}
                >
                  <option value="">Select your stage</option>
                  <option>Just Starting</option>
                  <option>Already Selling</option>
                  <option>Growing Business</option>
                  <option>Established Business</option>
                </select>
              </label>

              <label className="full-width">
                Estimated Budget
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                >
                  <option value="">Select your budget</option>
                  <option>Under $500</option>
                  <option>$500 – $1,000</option>
                  <option>$1,000 – $5,000</option>
                  <option>$5,000+</option>
                  <option>Not Decided Yet</option>
                </select>
              </label>

              <label className="full-width">
                Tell us about your project
                <textarea
                  name="details"
                  value={form.details}
                  onChange={handleChange}
                  placeholder="What are you looking to achieve?"
                  rows={4}
                />
              </label>
            </div>

            <button type="submit" className="contact-submit">
              Send My Requirements on WhatsApp <span>↗</span>
            </button>

            <p className="form-privacy">
              Your enquiry opens directly in WhatsApp.
              We don't store your information on this website.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
