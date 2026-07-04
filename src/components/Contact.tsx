import { useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import { MdCopyright } from "react-icons/md";
import { LampContainer } from "@/components/ui/lamp";
import { motion } from "motion/react";
import ContactGlobe from "./ContactGlobe";
import "./styles/Contact.css";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:mahektarannum1@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(
      form.name
    )}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${encodeURIComponent(
      form.email
    )}`;
    window.open(mailto);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="contact-section" id="contact">
      {/* ── Lamp Effect Header (top & center) ── */}
      <LampContainer className="min-h-[420px] md:min-h-[480px] w-full pt-12">
        <motion.div
          initial={{ opacity: 0.5, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="text-center"
        >
          <p className="contact-eyebrow">Get In Touch</p>
          <h2 className="contact-heading">
            Let's <span>Build</span> Together
          </h2>
          <p className="contact-desc">
            I'm open to internship opportunities, collaborations, and full-time
            roles. Drop me a message and I'll get back to you as soon as possible.
          </p>
        </motion.div>
      </LampContainer>

      {/* ── Contact Details and Form (below the lamp) ── */}
      <div className="contact-bottom-wrapper section-container">
        <div className="contact-wrapper">
          {/* Left: Info & Socials */}
          <div className="contact-left">
            <ContactGlobe />
            <div className="contact-info-list">
              <a
                href="mailto:mahektarannum1@gmail.com"
                className="contact-info-item"
                data-cursor="disable"
              >
                <span className="ci-icon">
                  <FiMail />
                </span>
                <span className="ci-text">mahektarannum1@gmail.com</span>
              </a>
              <a
                href="https://linkedin.com/in/mahektarannum"
                target="_blank"
                rel="noreferrer"
                className="contact-info-item"
                data-cursor="disable"
              >
                <span className="ci-icon">
                  <FiLinkedin />
                </span>
                <span className="ci-text">linkedin.com/in/mahektarannum</span>
              </a>
              <a
                href="https://github.com/mahektarannum1-svg"
                target="_blank"
                rel="noreferrer"
                className="contact-info-item"
                data-cursor="disable"
              >
                <span className="ci-icon">
                  <FiGithub />
                </span>
                <span className="ci-text">github.com/mahektarannum</span>
              </a>
            </div>
          </div>

          {/* Right: Form card */}
          <div className="contact-right">
            <form className="contact-form" onSubmit={handleSubmit} data-cursor="disable">
              <div className="cf-group">
                <label htmlFor="cf-name">Your Name</label>
                <input
                  id="cf-name"
                  name="name"
                  type="text"
                  placeholder="Mahek Tarannum"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                />
              </div>
              <div className="cf-group">
                <label htmlFor="cf-email">Email Address</label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  placeholder="hello@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                />
              </div>
              <div className="cf-group">
                <label htmlFor="cf-message">Message</label>
                <textarea
                  id="cf-message"
                  name="message"
                  placeholder="Tell me about the opportunity…"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button
                type="submit"
                className={`cf-submit ${sent ? "cf-submit--sent" : ""}`}
              >
                {sent ? (
                  "Message Sent ✓"
                ) : (
                  <>
                    Send Message <FiSend className="cf-send-icon" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ── Footer Strip ── */}
      <div className="contact-footer section-container">
        <span>Designed &amp; Developed by <strong>Mahek Tarannum</strong></span>
        <span className="cf-copy">
          <MdCopyright /> 2026
        </span>
      </div>
    </div>
  );
};

export default Contact;
