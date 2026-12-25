import { useState, useEffect, useRef } from "react";
import styles from "./Navbar.module.css";
import { Icon } from "../common/Icons";

const NAV_ITEMS = [
  { href: "#about", label: "About", id: "about" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#notes", label: "Notes", id: "notes" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const media = window.matchMedia("(min-width: 961px)");
    const onMediaChange = () => {
      if (media.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    media.addEventListener("change", onMediaChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      media.removeEventListener("change", onMediaChange);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <nav className={styles.navbar}>
        <a href="#" className={styles.brand}>
          <span className={styles.brandBracket}>&lt;</span>
          <span className={styles.brandName}>janigaurav</span>
          <span className={styles.brandBracket}> /&gt;</span>
        </a>

        {/* Desktop Nav Items */}
        <ul className={styles.navLinks}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className={`${styles.navLink} ${activeSection === item.id ? styles.navLinkActive : ""}`}
                aria-current={activeSection === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Group */}
        <div className={styles.actions}>
          <a
            href="https://github.com/janigaurav"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconBtn}
            aria-label="GitHub Profile"
          >
            <Icon name="GitHub" size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/bitwisebro"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactBtn}
            aria-label="LinkedIn Profile"
          >
            <Icon name="LinkedIn" size={15} />
            <span>LinkedIn</span>
            <Icon name="ArrowUpRight" size={13} />
          </a>

          {/* Mobile Menu Button */}
          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
          >
            <Icon name={menuOpen ? "Close" : "Menu"} size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        id="site-menu"
        className={`${styles.mobileDrawer} ${menuOpen ? styles.drawerOpen : ""}`}
      >
        <ul className={styles.mobileLinks}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={activeSection === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.mobileActions}>
          <a
            href="https://www.linkedin.com/in/bitwisebro"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mobileContactBtn}
            onClick={() => setMenuOpen(false)}
          >
            <Icon name="LinkedIn" size={18} />
            <span>Connect on LinkedIn</span>
          </a>
        </div>
      </div>
    </header>
  );
};
