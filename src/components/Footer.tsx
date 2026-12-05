
import { ArrowUpRight } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Platforms", href: "#platforms" },
  { label: "Services", href: "#services" },
  { label: "Our Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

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

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-top">

        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <img src="/logo.png" alt="E-Commerce With Awais" />
          </a>

          <p>
            Helping entrepreneurs build, launch and grow
            successful e-commerce businesses.
          </p>

          <a href="#contact" className="footer-cta">
            Start Your Journey
            <ArrowUpRight size={18} />
          </a>

          <div className="footer-socials">
            <span className="footer-social-heading">
              FOLLOW OUR JOURNEY
            </span>

            <div className="footer-social-list">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit our ${name}`}
                  title={name}
                  className="footer-social-icon"
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-column">
          <h4>EXPLORE</h4>
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer-column">
          <h4>GET IN TOUCH</h4>

          <a href="mailto:info@ecommercewithawais.com">
            info@ecommercewithawais.com
          </a>

          <a href="tel:03002502959">
            0300 2502959
          </a>

          <p>
            392 Wafaqi Colony Rd,
            <br />
            Johar Town, Lahore, Pakistan
          </p>
        </div>

      </div>

      <div className="footer-big-text">
        LET'S GROW<span>.</span>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} E-Commerce With Awais.
          All rights reserved.
        </p>

        <a href="#home">BACK TO TOP ↑</a>

        <p>DESIGNED WITH PURPOSE.</p>
      </div>
    </footer>
  );
}
