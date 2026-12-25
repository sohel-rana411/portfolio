import { motion } from "framer-motion";
import CountUp from "./CountUp.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { slideLeft, slideRight, fadeUp, stagger, viewport } from "../animations.js";
import { profile, education, careerGoal } from "../data/portfolioData.js";

const aboutStats = [
  { to: 4, decimals: 0, label: "Projects built" },
  { to: 9, decimals: 0, label: "Technologies" },
  { to: 3.46, decimals: 2, label: "Diploma CGPA" },
  { to: 5, decimals: 2, label: "SSC GPA" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading title="About me" subtitle="Who I am and where I'm headed" />
        <motion.div
          className="about__grid"
          variants={stagger(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.div variants={slideLeft}>
            <p>
              Hi, I'm Sohel. I study Computer Science and Technology at Rangpur
              Polytechnic Institute and spend my free time building Django
              projects, from task managers to a full online store. I'm now
              learning React to build faster, more interactive interfaces.
            </p>
            <h3>Career goal</h3>
            <p>{careerGoal}</p>
            <h3>Education</h3>
            <motion.ul className="timeline" variants={stagger(0.2)}>
              {education.map((item) => (
                <motion.li key={item.degree} variants={fadeUp} whileHover={{ x: 8 }}>
                  <strong>{item.degree}</strong>
                  <span>{item.place}</span>
                  <span>{item.detail}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
          <motion.dl className="profile-card" variants={slideRight} whileHover={{ y: -6 }}>
            <dt>Name</dt>
            <dd>Md. Sohel Rana</dd>
            <dt>Role</dt>
            <dd>{profile.title}</dd>
            <dt>Location</dt>
            <dd>{profile.location}</dd>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </dd>
            <dt>Languages</dt>
            <dd>Bengali, English</dd>
          </motion.dl>
        </motion.div>
        <motion.ul
          className="about__stats"
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {aboutStats.map((stat) => (
            <motion.li key={stat.label} variants={fadeUp}>
              <strong>
                <CountUp to={stat.to} decimals={stat.decimals} />
              </strong>
              <span>{stat.label}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
