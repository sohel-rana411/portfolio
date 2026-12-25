import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function ProjectCard({ project }) {
  const { title, category, description, image, tech, demo, github } = project;
  return (
    <motion.article className="project-card" variants={cardVariants} whileHover={{ y: -10 }}>
      <div className="project-card__media">
        <motion.img
          src={image}
          alt={`Screenshot of ${title}`}
          loading="lazy"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        />
        <span className="project-card__tag">{category}</span>
      </div>
      <div className="project-card__body">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="tags">
          {tech.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <div className="project-card__buttons">
          <motion.a className="btn btn--primary btn--sm" href={demo} target="_blank" rel="noreferrer" whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            Live demo
          </motion.a>
          <motion.a className="btn btn--ghost btn--sm" href={github} target="_blank" rel="noreferrer" whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            GitHub
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}
