import { useState } from "react";
import styles from "./Notes.module.css";
import notesData from "../../data/notes.json";
import { Icon } from "../common/Icons";
import { NoteDiagram } from "../common/NoteDiagram";
import { NoteReader } from "./NoteReader";

export const Notes = ({ activeNoteId, onSelectNote }) => {
  const [view, setView] = useState("grid");

  const activeIndex = activeNoteId
    ? notesData.notes.findIndex((n) => n.id === activeNoteId)
    : -1;
  const activeNote = activeIndex >= 0 ? notesData.notes[activeIndex] : null;
  const nextNote =
    activeIndex >= 0 && notesData.notes.length > 1
      ? notesData.notes[(activeIndex + 1) % notesData.notes.length]
      : null;

  return (
    <section className="section" id="notes">
      <div className="sectionInner">
        <header className="sectionMasthead">
          <div className={styles.mastheadRow}>
            <div className="sectionHead">
              <h2 className="sectionTitle">Now &amp; Notes</h2>
              <p className="sectionSubtitle">
                What I&apos;m currently focused on and short engineering notes from building
                deterministic test systems.
              </p>
            </div>

            <div
              className={styles.viewToggle}
              role="group"
              aria-label="Toggle notes view mode"
            >
              <button
                type="button"
                className={`${styles.toggleBtn} ${view === "grid" ? styles.toggleActive : ""}`}
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
              >
                <Icon name="Grid" size={14} />
                <span>Grid</span>
              </button>
              <button
                type="button"
                className={`${styles.toggleBtn} ${view === "list" ? styles.toggleActive : ""}`}
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
              >
                <Icon name="List" size={14} />
                <span>List</span>
              </button>
            </div>
          </div>
        </header>

        {/* Compact Now bar */}
        <aside className={styles.nowStrip} aria-label="Current focus">
          <div className={styles.nowHead}>
            <span className={styles.liveDot} aria-hidden="true" />
            <span className={styles.nowEyebrow}>Now · {notesData.nowUpdated}</span>
          </div>
          <dl className={styles.nowGrid}>
            {notesData.nowItems.map((item) => (
              <div key={item.label} className={styles.nowItem}>
                <dt className={styles.nowLabel}>{item.label}</dt>
                <dd className={styles.nowDetail}>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </aside>

        {/* Articles: Grid or List */}
        {view === "grid" ? (
          <div className={styles.grid}>
            {notesData.notes.map((note) => (
              <button
                key={note.id}
                type="button"
                className={styles.card}
                onClick={() => onSelectNote(note.id)}
              >
                <div className={styles.cardDiagram}>
                  <NoteDiagram variant={note.id} compact />
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.metaRow}>
                    <span className={styles.noteTag}>{note.tag}</span>
                    <span className={styles.noteMeta}>
                      {note.date} · {note.readTime}
                    </span>
                  </div>
                  <h3 className={styles.noteTitle}>{note.title}</h3>
                  <p className={styles.noteSummary}>{note.summary}</p>
                  <span className={styles.readLink}>
                    <span>Read note</span>
                    <Icon name="ArrowRight" size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <ul className={styles.list}>
            {notesData.notes.map((note) => (
              <li key={note.id} className={styles.listRow}>
                <button
                  type="button"
                  className={styles.listBtn}
                  onClick={() => onSelectNote(note.id)}
                >
                  <div className={styles.listMain}>
                    <div className={styles.metaRow}>
                      <span className={styles.noteTag}>{note.tag}</span>
                      <span className={styles.noteMeta}>
                        {note.date} · {note.readTime}
                      </span>
                    </div>
                    <h3 className={styles.noteTitle}>{note.title}</h3>
                    <p className={styles.noteSummary}>{note.summary}</p>
                  </div>
                  <span className={styles.listArrow} aria-hidden="true">
                    <Icon name="ArrowRight" size={17} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <NoteReader
        note={activeNote}
        onClose={() => onSelectNote(null)}
        onNext={nextNote ? () => onSelectNote(nextNote.id) : undefined}
        nextTitle={nextNote?.title}
      />
    </section>
  );
};
