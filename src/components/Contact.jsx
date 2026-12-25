import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SocialIcons from "./SocialIcons.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { slideLeft, slideRight, stagger, fadeUp, viewport } from "../animations.js";
import { profile } from "../data/portfolioData.js";

const emptyForm = { name: "", email: "", subject: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!emailPattern.test(values.email)) errors.email = "Enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Enter a subject.";
  if (!values.message.trim()) errors.message = "Write a message.";
  return errors;
}

const svgProps = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

const infoItems = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone}`,
    icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
  },
  {
    label: "Location",
    value: profile.location,
    icon: (
      <>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
];

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status !== "sending") setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const foundErrors = validate(formData);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    setStatus("sending");
    try {
      // The message is delivered to your email inbox through Web3Forms.
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          from_name: "Portfolio Website",
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      setStatus("sent");
      setFormData(emptyForm);
    } catch {
      setStatus("error");
    }
  };

  const fields = [
    { name: "name", label: "Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "subject", label: "Subject", type: "text" },
  ];

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <SectionHeading title="Get in touch" subtitle="Have a project or an opportunity? Let's talk." />
        <motion.div
          className="contact__grid"
          variants={stagger(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.div className="contact__info" variants={slideLeft}>
            <h3>Let's build something together</h3>
            <p>Send me a message and I'll get back to you as soon as I can.</p>
            <motion.ul variants={stagger(0.15)}>
              {infoItems.map(({ label, value, href, icon }) => (
                <motion.li key={label} className="info-card" variants={fadeUp} whileHover={{ x: 8 }}>
                  <span className="info-card__icon">
                    <svg {...svgProps}>{icon}</svg>
                  </span>
                  <span>
                    <small>{label}</small>
                    {href ? <a href={href}>{value}</a> : <strong>{value}</strong>}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
            <div className="contact__social">
              <span>Follow me on social media</span>
              <SocialIcons />
            </div>
          </motion.div>

          <motion.form className="form" onSubmit={handleSubmit} noValidate variants={slideRight}>
            {fields.map(({ name, label, type }) => (
              <label key={name}>
                {label}
                <input
                  type={type}
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors[name])}
                />
                {errors[name] && <span className="form__error">{errors[name]}</span>}
              </label>
            ))}
            <label>
              Message
              <textarea
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="form__error">{errors.message}</span>}
            </label>
            <motion.button type="submit" className="btn btn--primary" disabled={status === "sending"} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              {status === "sending" ? "Sending..." : "Send message"}
            </motion.button>
            <AnimatePresence>
              {(status === "sent" || status === "error") && (
                <motion.p
                  className={status === "sent" ? "form__success" : "form__failure"}
                  role="status"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {status === "sent"
                    ? "Message sent. Thank you, I'll reply soon."
                    : `Could not send the message. Please email me directly at ${profile.email}.`}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
