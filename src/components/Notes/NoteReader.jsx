import { useEffect, useRef, useState } from "react";
import styles from "./NoteReader.module.css";
import { Icon } from "../common/Icons";
import { NoteDiagram } from "../common/NoteDiagram";

export const NoteReader = ({ note, onClose, onNext, nextTitle }) => {
  const scrollRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!note) return;
    setProgress(0);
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
  }, [note, onClose]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setProgress(100);
      return;
    }
    setProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
  };

  if (!note) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="note-reader-title"
      onClick={onClose}
    >
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.progressTrack} aria-hidden="true">
          <div className={styles.progressBar} style={{ width: `${progress}%` }} />
        </div>

        <header className={styles.header}>
          <button
            type="button"
            onClick={onClose}
            className={styles.backBtn}
            aria-label="Back to all notes"
          >
            <Icon name="ArrowLeft" size={15} />
            <span>All notes</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close note"
          >
            <Icon name="Close" size={18} />
          </button>
        </header>

        <article
          ref={scrollRef}
          onScroll={handleScroll}
          className={styles.scrollBody}
        >
          <div className={styles.metaRow}>
            <span className={styles.tag}>{note.tag}</span>
            {note.date && <span className={styles.metaText}>{note.date}</span>}
            <span className={styles.metaDot} aria-hidden="true">·</span>
            <span className={styles.metaText}>{note.readTime}</span>
          </div>

          <h2 id="note-reader-title" className={styles.title}>
            {note.title}
          </h2>
          <p className={styles.lede}>{note.summary}</p>

          <div className={styles.diagramWrap}>
            <NoteDiagram variant={note.id} />
          </div>

          <div className={styles.prose}>
            {(note.body || []).map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <section className={styles.takeawaysBox} aria-label="Key takeaways">
            <h3 className={styles.takeawaysTitle}>Key takeaways</h3>
            <ul className={styles.takeawaysList}>
              {note.takeaways.map((point) => (
                <li key={point} className={styles.takeawayItem}>
                  <span className={styles.takeawayBadge} aria-hidden="true">
                    <Icon name="Check" size={11} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {onNext && nextTitle && (
            <footer className={styles.footer}>
              <span className={styles.nextLabel}>Next note</span>
              <button type="button" onClick={onNext} className={styles.nextBtn}>
                <span>{nextTitle}</span>
                <Icon name="ArrowRight" size={16} />
              </button>
            </footer>
          )}
        </article>
      </div>
    </div>
  );
};
