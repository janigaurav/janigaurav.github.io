import { useState, useEffect, useRef } from "react";
import styles from "./CommandPalette.module.css";
import { Icon } from "./Icons";

export const CommandPalette = ({ open, onClose }) => {
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const inputRef = useRef(null);

  const actions = [
    { id: "about", label: "Jump to About", hint: "#about", icon: "ArrowRight", type: "scroll", target: "#about" },
    { id: "skills", label: "Jump to Skills", hint: "#skills", icon: "ArrowRight", type: "scroll", target: "#skills" },
    { id: "experience", label: "Jump to Experience", hint: "#experience", icon: "ArrowRight", type: "scroll", target: "#experience" },
    { id: "projects", label: "Jump to Projects", hint: "#projects", icon: "ArrowRight", type: "scroll", target: "#projects" },
    { id: "notes", label: "Jump to Now & Notes", hint: "#notes", icon: "ArrowRight", type: "scroll", target: "#notes" },
    { id: "contact", label: "Jump to Contact", hint: "#contact", icon: "ArrowRight", type: "scroll", target: "#contact" },
    { id: "copy-url", label: "Copy Portfolio URL", hint: "janigaurav.github.io", icon: "Copy", type: "copy", value: "https://janigaurav.github.io/" },
    { id: "github", label: "Open GitHub Profile", hint: "github.com/janigaurav", icon: "GitHub", type: "external", href: "https://github.com/janigaurav" },
    { id: "linkedin", label: "Open LinkedIn Profile", hint: "linkedin.com/in/bitwisebro", icon: "LinkedIn", type: "external", href: "https://www.linkedin.com/in/bitwisebro" },
  ];

  useEffect(() => {
    if (open) {
      setQuery("");
      setCopiedId(null);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const normalized = query.trim().toLowerCase();
  const filtered = actions.filter(
    (item) =>
      item.label.toLowerCase().includes(normalized) ||
      item.hint.toLowerCase().includes(normalized)
  );

  const execute = async (item) => {
    if (item.type === "scroll") {
      const el = document.querySelector(item.target);
      el?.scrollIntoView({ behavior: "smooth" });
      onClose();
    } else if (item.type === "copy") {
      try {
        await navigator.clipboard.writeText(item.value);
        setCopiedId(item.id);
        setTimeout(() => onClose(), 550);
      } catch {
        onClose();
      }
    } else if (item.type === "external") {
      window.open(item.href, "_blank", "noopener,noreferrer");
      onClose();
    }
  };

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
      onClick={onClose}
    >
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <div className={styles.searchBar}>
          <Icon name="Search" size={16} />
          <input
            ref={inputRef}
            type="text"
            className={styles.input}
            placeholder="Type a section, action, or link..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter commands"
          />
          <kbd className={styles.escKey}>ESC</kbd>
        </div>

        <ul className={styles.list}>
          {filtered.length === 0 ? (
            <li className={styles.empty}>No matching commands.</li>
          ) : (
            filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={styles.itemBtn}
                  onClick={() => execute(item)}
                >
                  <span className={styles.itemLeft}>
                    <Icon name={copiedId === item.id ? "Check" : item.icon} size={15} />
                    <span>{copiedId === item.id ? "Copied to clipboard!" : item.label}</span>
                  </span>
                  <span className={styles.itemHint}>{item.hint}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};
