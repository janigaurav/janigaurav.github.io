import styles from "./Experience.module.css";
import historyData from "../../data/history.json";
import { Icon } from "../common/Icons";

export const Experience = () => {
  return (
    <section className="section" id="experience">
      <div className="sectionInner">
        <header className="sectionMasthead">
          <div className="sectionHead">
            <h2 className="sectionTitle">Experience</h2>
          </div>
        </header>

        <ol className={styles.entries}>
          {historyData.map((item, idx) => {
            const isCurrent = item.endDate === "Present";

            return (
              <li
                key={idx}
                className={`${styles.entry} ${isCurrent ? styles.current : ""}`}
              >
                <div className={styles.entryHead}>
                  <div className={styles.titleGroup}>
                    <h3 className={styles.role}>{item.role}</h3>
                    {isCurrent && <span className={styles.currentTag}>Current</span>}
                  </div>
                  <span className={styles.period}>
                    {item.startDate} — {item.endDate}
                  </span>
                </div>

                <div className={styles.orgLine}>
                  <span className={styles.org}>{item.organisation}</span>
                  <span className={styles.sep}>/</span>
                  <span>{item.type}</span>
                  <span className={styles.sep}>/</span>
                  <span className={styles.location}>
                    <Icon name="MapPin" size={12} />
                    {item.location}
                  </span>
                </div>

                <ul className={styles.bullets}>
                  {item.experiences.map((exp, expIdx) => (
                    <li key={expIdx} className={styles.bullet}>
                      <span className={styles.bulletMark} aria-hidden="true" />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.techRow}>
                  {item.skills.map((skill, sIdx) => (
                    <span key={sIdx} className={styles.techPill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
