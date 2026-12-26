import { useState } from "react";
import styles from "./Contact.module.css";
import { Icon } from "../common/Icons";

const PORTFOLIO_URL = "https://janigaurav.github.io/";

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="sectionInner">
        <header className="sectionMasthead">
          <div className="sectionHead">
            <h2 className="sectionTitle">Elsewhere</h2>
          </div>
        </header>

        <div className={styles.contactCard}>
          <div className={styles.copyCol}>
            <h3 className={styles.cardHeading}>Find my work or say hello on LinkedIn</h3>
            <p className={styles.cardBody}>
              If you clicked over from my resume, you already have the essentials. The best
              places to browse my code or connect are below.
            </p>
            <div className={styles.linkRow}>
              <a
                href="https://www.linkedin.com/in/bitwisebro"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.dottedLink}
              >
                <span>LinkedIn</span>
                <Icon name="ArrowUpRight" size={14} />
              </a>
              <a
                href="https://github.com/janigaurav"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.dottedLink}
              >
                <span>GitHub</span>
                <Icon name="ArrowUpRight" size={14} />
              </a>
            </div>
          </div>

          <div className={styles.actionCol}>
            <div className={styles.copyWrapper}>
              <span
                className={`${styles.tooltip} ${copied ? styles.tooltipVisible : ""}`}
                aria-live="polite"
              >
                {copied ? "Copied" : "Copy link"}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className={`${styles.splitCopyBtn} ${copied ? styles.splitCopyCopied : ""}`}
                aria-label="Copy portfolio URL to clipboard"
              >
                <span className={styles.splitIcon}>
                  <Icon name={copied ? "Check" : "Copy"} size={16} />
                </span>
                <span className={styles.splitValue}>janigaurav.github.io</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
