import { useEffect, useState } from "react";
import styles from "./Hero.module.css";
import { Icon } from "../common/Icons";
import notesData from "../../data/notes.json";

const formatIST = () =>
  new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(new Date())
    .toUpperCase();

export const Hero = ({ onOpenNote }) => {
  const [istTime, setIstTime] = useState(formatIST);
  const latestNote = notesData.notes[0];

  useEffect(() => {
    const timer = setInterval(() => setIstTime(formatIST()), 30000);
    return () => clearInterval(timer);
  }, []);

  const handleLatestNote = (e) => {
    if (latestNote && onOpenNote) {
      e.preventDefault();
      onOpenNote(latestNote.id);
    }
  };

  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowDot} aria-hidden="true" />
          <span>SDET - II at Diligent · Bengaluru</span>
        </p>

        <h1 className={styles.headline}>Gaurav Jani</h1>

        <p className={styles.lead}>
          I design Playwright test frameworks, conflict-free parallel test infrastructure,
          and CI quality gates that let engineering teams ship daily without surprises.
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

        <div className={styles.metaBar}>
          {latestNote && (
            <a
              href="#notes"
              onClick={handleLatestNote}
              className={styles.latestNote}
            >
              <span className={styles.noteTag}>Latest note</span>
              <span className={styles.noteTitle}>{latestNote.title}</span>
              <Icon name="ArrowRight" size={13} />
            </a>
          )}

          <span className={styles.clock} aria-label="Current time in Bengaluru, India">
            {istTime} IST · Bengaluru
          </span>
        </div>
      </div>
    </section>
  );
};
