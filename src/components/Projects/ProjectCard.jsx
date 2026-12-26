import styles from "./ProjectCard.module.css";
import { Icon } from "../common/Icons";

export const ProjectCard = ({ project, onOpenCaseStudy }) => {
  const {
    title,
    category,
    description,
    highlights,
    skills,
    demo,
    source,
    sourceLabel,
    impact,
    caseStudy,
  } = project;

  return (
    <article className={styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.categoryBadge}>{category}</span>
        {impact && <span className={styles.impactLine}>{impact}</span>}
      </div>

      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>

      {highlights && highlights.length > 0 && (
        <ul className={styles.highlightsList}>
          {highlights.map((item, idx) => (
            <li key={idx} className={styles.highlightItem}>
              <span className={styles.highlightDot}>
                <Icon name="Check" size={11} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.skills}>
        {skills.map((skill, idx) => (
          <span key={idx} className={styles.skillTag}>
            {skill}
          </span>
        ))}
      </div>

      <div className={styles.actions}>
        {caseStudy && onOpenCaseStudy ? (
          <>
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className={styles.primaryLink}
            >
              <Icon name="BookOpen" size={14} />
              <span>Case study</span>
              <Icon name="ArrowRight" size={13} />
            </button>
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryLink}
            >
              <Icon name="GitHub" size={14} />
              <span>{sourceLabel || "Source"}</span>
            </a>
          </>
        ) : (
          <>
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryLink}
            >
              <Icon name="GitHub" size={15} />
              <span>{sourceLabel || "Source Code"}</span>
              <Icon name="ArrowUpRight" size={13} />
            </a>
            {demo && demo !== source && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryLink}
              >
                <span>Live Demo</span>
                <Icon name="ExternalLink" size={13} />
              </a>
            )}
          </>
        )}
      </div>
    </article>
  );
};
