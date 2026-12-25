import { useState } from "react";
import styles from "./Notes.module.css";
import notesData from "../../data/notes.json";
import { Icon } from "../common/Icons";

export const Notes = () => {
  const [openId, setOpenId] = useState(notesData.notes[0]?.id ?? null);

  const toggleNote = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section" id="notes">
      <div className="sectionInner">
        <header className="sectionMasthead">
          <div className="sectionHead">
            <h2 className="sectionTitle">Now &amp; Notes</h2>
            <p className="sectionSubtitle">
              What I&apos;m currently focused on and a few short notes from building test systems.
            </p>
          </div>
        </header>

        <div className={styles.layout}>
          {/* Left: Now Card */}
          <aside className={styles.nowPanel} aria-label="Current focus">
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>Now</span>
              <span className={styles.liveBadge}>
                <span className={styles.liveDot} />
                Active
              </span>
            </div>

            <dl className={styles.nowList}>
              {notesData.nowItems.map((item) => (
                <div key={item.label} className={styles.nowItem}>
                  <dt className={styles.nowLabel}>{item.label}</dt>
                  <dd className={styles.nowDetail}>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </aside>

          {/* Right: Expandable Engineering Notes */}
          <div className={styles.notesPanel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>Notes</span>
            </div>

            <ul className={styles.notesList}>
              {notesData.notes.map((note) => {
                const isOpen = openId === note.id;
                return (
                  <li key={note.id} className={styles.noteItem}>
                    <button
                      type="button"
                      className={styles.noteTrigger}
                      aria-expanded={isOpen}
                      aria-controls={`note-panel-${note.id}`}
                      onClick={() => toggleNote(note.id)}
                    >
                      <div className={styles.noteHeader}>
                        <div className={styles.noteMeta}>
                          <span className={styles.noteTag}>{note.tag}</span>
                          <span className={styles.noteRead}>{note.readTime}</span>
                        </div>
                        <h3 className={styles.noteTitle}>{note.title}</h3>
                        <p className={styles.noteSummary}>{note.summary}</p>
                      </div>
                      <span className={styles.noteChevron} aria-hidden="true">
                        <Icon name={isOpen ? "ChevronUp" : "ChevronDown"} size={18} />
                      </span>
                    </button>

                    {isOpen && (
                      <div id={`note-panel-${note.id}`} className={styles.noteBody}>
                        <ul className={styles.takeawayList}>
                          {note.takeaways.map((point) => (
                            <li key={point} className={styles.takeawayItem}>
                              <span className={styles.takeawayMark} aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
