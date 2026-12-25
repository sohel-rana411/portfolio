import { motion } from "framer-motion";
import { fadeUp, viewport } from "../animations.js";

export default function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      className="section-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </motion.div>
  );
}
