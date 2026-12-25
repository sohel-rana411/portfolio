import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import { fadeUp, stagger, viewport } from "../animations.js";
import { services } from "../data/portfolioData.js";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading title="What I Offer" subtitle="Web development work I can do for you" />
        <motion.div
          className="services__grid"
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {services.map((service) => (
            <motion.article key={service.title} className="service-card" variants={fadeUp} whileHover={{ y: -8 }}>
              <div className="service-card__icon">
                <img src={`/skills/${service.icon}`} alt="" />
              </div>
              <h3>{service.title}</h3>
              <ul>
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a href="#contact">Learn more →</a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
