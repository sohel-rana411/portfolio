import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import { skills } from "../data/portfolioData.js";

// The list is repeated twice so the loop is seamless: the track moves
// exactly half of its width, then starts again from the beginning.
const loopedSkills = [...skills, ...skills];

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeading title="Skills" subtitle="Tools I use to build things" />
      </div>
      <div className="marquee">
        <motion.ul
          className="marquee__track"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, ease: "linear", repeat: Infinity }}
        >
          {loopedSkills.map((skill, index) => (
            <motion.li
              key={`${skill.name}-${index}`}
              className="marquee__item"
              whileHover={{ scale: 1.15 }}
              aria-hidden={index >= skills.length}
            >
              <span
                className="marquee__icon"
                role="img"
                aria-label={`${skill.name} logo`}
                style={{
                  WebkitMaskImage: `url(/skills/plain/${skill.icon})`,
                  maskImage: `url(/skills/plain/${skill.icon})`,
                }}
              />
              <span className="marquee__label">{skill.name}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
