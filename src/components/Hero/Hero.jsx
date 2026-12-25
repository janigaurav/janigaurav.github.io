import styles from "./Hero.module.css";
import { Icon } from "../common/Icons";

export const Hero = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowDot} aria-hidden="true" />
          <span>SDET - II at Diligent · Bengaluru</span>
        </p>

        <h1 className={styles.headline}>Gaurav Jani</h1>

        <p className={styles.lead}>
          I design Playwright test frameworks, Dockerized API mocks, and CI quality gates
          that let engineering teams ship daily without surprises.
        </p>

        <div className={styles.actionGroup}>
          <a href="#projects" className={styles.primaryBtn}>
            <span>View Projects</span>
            <Icon name="ArrowRight" size={15} />
          </a>
          <a
            href="https://github.com/janigaurav"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
            aria-label="GitHub Profile"
          >
            <Icon name="GitHub" size={16} />
            <span>GitHub</span>
            <Icon name="ArrowUpRight" size={13} />
          </a>
          <a
            href="https://www.linkedin.com/in/bitwisebro"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
            aria-label="LinkedIn Profile"
          >
            <Icon name="LinkedIn" size={15} />
            <span>LinkedIn</span>
            <Icon name="ArrowUpRight" size={13} />
          </a>
        </div>
      </div>
    </section>
  );
};
