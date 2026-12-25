import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { stagger, viewport } from "../animations.js";
import { projects } from "../data/portfolioData.js";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading title="Projects" subtitle="All the things I've built" />
        <motion.div
          className="projects__grid"
          variants={stagger(0.18)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
