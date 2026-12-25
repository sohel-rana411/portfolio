import { motion } from "framer-motion";
import SocialIcons from "./SocialIcons.jsx";
import { fadeUp, stagger, viewport } from "../animations.js";
import { profile } from "../data/portfolioData.js";
import Logo from "./Logo.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <motion.div
        className="container footer__inner"
        variants={stagger(0.15)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <motion.div className="footer__brand" variants={fadeUp}>
          <a href="#home" className="navbar__logo">
            <Logo />
          </a>
          <strong>{profile.name}</strong>
        </motion.div>
        <motion.div variants={fadeUp}>
          <SocialIcons />
        </motion.div>
        <motion.small variants={fadeUp}>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </motion.small>
      </motion.div>
    </footer>
  );
}
