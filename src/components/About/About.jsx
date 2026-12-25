import styles from "./About.module.css";

export const About = () => {
  return (
    <section className="section" id="about">
      <div className="sectionInner">
        <header className="sectionMasthead">
          <div className="sectionHead">
            <h2 className="sectionTitle">About</h2>
          </div>
        </header>

        <div className={styles.bioWrap}>
          <p className={styles.lead}>
            I care about making software releases boring—in the best way. When test suites
            are deterministic and fast, engineers ship faster with confidence.
          </p>

          <div className={styles.paragraphs}>
            <p>
              I started in backend development as a Java intern at Magical Umbrella before
              moving into quality engineering at Testrig Technologies, where I built E2E
              automation and k6 load suites for products at Ribbon and AIRR Labs.
            </p>
            <p>
              Today as an SDET - II at Diligent in Bengaluru, I architect Playwright and
              TypeScript frameworks from scratch, isolate microservice dependencies with
              Dockerized API mocks, and maintain GitHub Actions quality gates.
            </p>
          </div>

          <p className={styles.metaNote}>
            Bengaluru, India · Open to Senior QA, SDET &amp; Software Engineering roles
          </p>
        </div>
      </div>
    </section>
  );
};
