import { motion } from "framer-motion";
import SocialIcons from "./SocialIcons.jsx";
import useTypingEffect from "../hooks/useTypingEffect.js";
import { fadeUp, stagger } from "../animations.js";
import { profile } from "../data/portfolioData.js";

const typedTitles = ["Junior Web Developer", "Full-Stack Web Developer", "Django Developer", "React Developer"];
const techBadges = [
  { name: "HTML5", icon: "html5.svg" },
  { name: "CSS3", icon: "css3.svg" },
  { name: "Python", icon: "python.svg" },
  { name: "Django", icon: "django.svg" },
  { name: "DRF", icon: "DRF_logo.svg" },
  { name: "MySQL", icon: "mysql.svg" },
];

const floatAnimation = (seconds) => ({
  animate: { y: [0, -10, 0] },
  transition: { duration: seconds, repeat: Infinity, ease: "easeInOut" },
});

export default function Hero() {
  const typedTitle = useTypingEffect(typedTitles);

  return (
    <section id="home" className="hero">
      <motion.div className="hero__blob hero__blob--one" animate={{ x: [0, 40, 0], y: [0, -30, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="hero__blob hero__blob--two" animate={{ x: [0, -40, 0], y: [0, 30, 0] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} />

      <div className="container hero__inner">
        <motion.div className="hero__text" variants={stagger(0.14)} initial="hidden" animate="visible">
          <motion.span className="badge" variants={fadeUp}>
            <span className="badge__dot" />Let's Build Something Great Together.
          </motion.span>
          <motion.h1 variants={fadeUp}>
            Hi! I'm <span className="gradient-text"> {profile.name}</span>
          </motion.h1>
          <motion.p className="hero__role" variants={fadeUp}>
            I'm a <span className="hero__typed">{typedTitle}</span>
          </motion.p>
          <motion.p className="hero__intro" variants={fadeUp}>
            {profile.intro}
          </motion.p>
          <motion.ul className="tech-badges" variants={fadeUp}>
            {techBadges.map((badge) => (
              <li key={badge.name}>
                <img src={`/skills/${badge.icon}`} alt="" /> {badge.name}
              </li>
            ))}
          </motion.ul>
          <motion.div className="hero__buttons" variants={fadeUp}>
            <motion.a className="btn btn--neon" href={profile.cv} download whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
              Download CV
            </motion.a>
            <motion.a className="btn btn--outline" href="#projects" whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
              View Projects
            </motion.a>
          </motion.div>
          <motion.div className="hero__follow" variants={fadeUp}>
            <span>Follow me:</span>
            <SocialIcons />
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__photo"
          initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        >
          <motion.div className="hero__float" animate={{ y: [0, -14, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
            <motion.pre className="code-card" {...floatAnimation(5)}>
{`const developer = {
  name: "Sohel Rana",
  skills: ["Python", "Django"],
  passion: ∞
}`}
            </motion.pre>
            <motion.div className="stat-card stat-card--a" {...floatAnimation(4.5)}>
              <strong>1</strong> Projects
            </motion.div>
            <motion.div className="stat-card stat-card--b" {...floatAnimation(5.5)}>
              <strong>2027</strong> Diploma
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a href="#about" className="hero__scroll" aria-label="Scroll to About section" animate={{ y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
        ↓
      </motion.a>
    </section>
  );
}
