import { useEffect, useRef } from "react";
import styles from "./CaseStudyDrawer.module.css";
import { Icon } from "../common/Icons";
import { NoteDiagram } from "../common/NoteDiagram";

export const CaseStudyDrawer = ({ project, onClose, onNext, nextTitle }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    if (scrollRef.current) scrollRef.current.scrollTop = 0;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project || !project.caseStudy) return null;

  const { caseStudy } = project;
  const isProfileLink = project.source === "https://github.com/janigaurav";

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <header className={styles.header}>
          <span className={styles.kicker}>
            <span className={styles.kickerDot} aria-hidden="true" />
            <span>Case Study · {project.category}</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close case study"
          >
            <Icon name="Close" size={18} />
          </button>
        </header>

        <div ref={scrollRef} className={styles.scrollBody}>
          <h2 id="case-study-title" className={styles.title}>
            {project.title}
          </h2>
          <p className={styles.summary}>{caseStudy.summary}</p>

          <div className={styles.metaPills}>
            <span className={styles.metaPill}>{caseStudy.role}</span>
            <span className={styles.metaPill}>{caseStudy.context}</span>
            <span className={styles.metaPill}>{caseStudy.readTime}</span>
          </div>

          {caseStudy.metrics && caseStudy.metrics.length > 0 && (
            <dl className={styles.metricsRow}>
              {caseStudy.metrics.map((metric) => (
                <div key={metric.label} className={styles.metricItem}>
                  <dt className={styles.metricValue}>{metric.value}</dt>
                  <dd className={styles.metricLabel}>{metric.label}</dd>
                </div>
              ))}
            </dl>
          )}

          {caseStudy.diagram && (
            <div className={styles.diagramWrap}>
              <NoteDiagram variant={caseStudy.diagram} />
            </div>
          )}

          <div className={styles.sectionBlock}>
            <h3 className={styles.subhead}>The problem</h3>
            <p className={styles.prose}>{caseStudy.problem}</p>
          </div>

          <div className={styles.sectionBlock}>
            <h3 className={styles.subhead}>What I built</h3>
            <ul className={styles.checklist}>
              {caseStudy.built.map((item) => (
                <li key={item} className={styles.checkItem}>
                  <span className={styles.checkBadge} aria-hidden="true">
                    <Icon name="Check" size={11} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {caseStudy.quote && (
            <blockquote className={styles.quote}>
              <p>
                <mark>{caseStudy.quote}</mark>
              </p>
            </blockquote>
          )}

          <div className={styles.sectionBlock}>
            <h3 className={styles.subhead}>Outcome</h3>
            <p className={styles.prose}>{caseStudy.outcome}</p>
          </div>

          <div className={styles.stackRow}>
            <span className={styles.stackLabel}>Built with</span>
            <div className={styles.tags}>
              {project.skills.map((skill) => (
                <span key={skill} className={styles.tag}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <footer className={styles.footer}>
            <a
              href={project.source}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sourceLink}
            >
              <Icon name="GitHub" size={15} />
              <span>{isProfileLink ? "Browse GitHub" : "View Source"}</span>
              <Icon name="ArrowUpRight" size={13} />
            </a>

            {onNext && nextTitle && (
              <button type="button" onClick={onNext} className={styles.nextBtn}>
                <span className={styles.nextHint}>Next:</span>
                <span>{nextTitle}</span>
                <Icon name="ArrowRight" size={14} />
              </button>
            )}
          </footer>
        </div>
      </div>
    </div>
  );
};
