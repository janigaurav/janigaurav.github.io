import styles from "./Skills.module.css";
import skillsData from "../../data/skills.json";

const CATEGORY_ORDER = [
  "Languages & Core",
  "Automation & QA",
  "DevOps & Cloud",
  "Databases",
  "Tools & Workflow",
  "Web & Frontend",
];

export const Skills = () => {
  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    items: skillsData.filter((skill) => skill.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <section className="section" id="skills">
      <div className="sectionInner">
        <header className="sectionMasthead">
          <div className="sectionHead">
            <h2 className="sectionTitle">Skills</h2>
            <p className="sectionSubtitle">
              Tools I use across test automation, backend services, and CI/CD pipelines.
            </p>
          </div>
        </header>

        <dl className={styles.matrix}>
          {grouped.map(({ category, items }) => (
            <div key={category} className={styles.row}>
              <dt className={styles.rowLabel}>{category}</dt>
              <dd className={styles.rowItems}>
                {items.map((item) => (
                  <span key={item.name} className={styles.chip}>
                    {item.name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
