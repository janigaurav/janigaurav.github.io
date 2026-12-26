import styles from "./About.module.css";

const ABOUT_ROWS = [
  {
    label: "Who I am",
    paragraphs: [
      "I care about making software releases boring—in the best way. When test suites are deterministic and fast, engineers ship with confidence instead of holding their breath before every deploy.",
    ],
  },
  {
    label: "What I've built",
    paragraphs: [
      "I started in backend development as a Java intern at Magical Umbrella before moving into quality engineering at Testrig Technologies, where I built E2E automation, k6 load suites, and Dockerized mocks for third-party e-commerce APIs (like TikTok) across Ribbon and AIRR Labs.",
      "Today as an SDET - II at Diligent in Bengaluru, I architect Playwright and TypeScript frameworks from scratch, manage parallel test state through a locked User Store pool, and maintain GitHub Actions quality gates—automating 3,000+ API and E2E tests and cutting regression from 2 days to 3–4 hours.",
    ],
  },
  {
    label: "What I'm exploring",
    paragraphs: [
      "AI-assisted failure triage, structured prompt workflows across test design and exploratory testing, contract verification, and faster local-to-CI feedback loops.",
    ],
  },
];

export const About = () => {
  return (
    <section className="section" id="about">
      <div className="sectionInner">
        <header className="sectionMasthead">
          <div className="sectionHead">
            <h2 className="sectionTitle">About</h2>
            <p className={styles.introLead}>
              Hi, I&apos;m Gaurav. I like test infrastructure that feels calm, predictable,
              and boring enough that teams stop worrying about releases.
            </p>
          </div>
        </header>

        <div className={styles.editorialRows}>
          {ABOUT_ROWS.map((row) => (
            <div key={row.label} className={styles.row}>
              <h3 className={styles.rowLabel}>{row.label}</h3>
              <div className={styles.rowBody}>
                {row.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <blockquote className={styles.pullQuote}>
          <span className={styles.quoteLabel}>Something I learned the hard way</span>
          <p>
            Average response times hide tail latency, and{" "}
            <mark>shared test users break parallel CI trust</mark> faster than flaky selectors.
            Isolate state early and gate on p95/p99, not averages.
          </p>
        </blockquote>

        <p className={styles.metaNote}>
          Bengaluru, India · Open to Senior QA, SDET &amp; Software Engineering roles
        </p>
      </div>
    </section>
  );
};
