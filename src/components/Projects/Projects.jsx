import { useState } from "react";
import styles from "./Projects.module.css";
import projectsData from "../../data/projects.json";
import { ProjectCard } from "./ProjectCard";
import { CaseStudyDrawer } from "./CaseStudyDrawer";
import { Icon } from "../common/Icons";

export const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const categories = ["All", "Automation", "Backend", "Tools"];
  const caseStudyProjects = projectsData.filter((p) => Boolean(p.caseStudy));

  const filteredProjects =
    filter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  const featuredProjects =
    filter === "All"
      ? filteredProjects.filter((p) => p.featured)
      : filteredProjects;

  const indexProjects =
    filter === "All" ? filteredProjects.filter((p) => !p.featured) : [];

  const currentCaseIndex = activeCaseStudy
    ? caseStudyProjects.findIndex((p) => p.title === activeCaseStudy.title)
    : -1;
  const nextCaseProject =
    currentCaseIndex >= 0 && caseStudyProjects.length > 1
      ? caseStudyProjects[(currentCaseIndex + 1) % caseStudyProjects.length]
      : null;

  return (
    <section className="section" id="projects">
      <div className="sectionInner">
        <header className="sectionMasthead">
          <div className="sectionHead">
            <h2 className="sectionTitle">Projects</h2>
            <p className="sectionSubtitle">
              Selected automation frameworks, backend services, and open-source CLI utilities.
            </p>
          </div>
        </header>

        {/* Filter Toolbar */}
        <div className={styles.controls}>
          <div className={styles.filterGroup} role="group" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`${styles.filterBtn} ${filter === cat ? styles.filterActive : ""}`}
                aria-pressed={filter === cat}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Projects Grid */}
        <div className={styles.grid}>
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              onOpenCaseStudy={setActiveCaseStudy}
            />
          ))}
        </div>

        {/* Open Source & Utilities Index (when viewing All) */}
        {indexProjects.length > 0 && (
          <div className={styles.indexSection}>
            <div className={styles.indexHeader}>
              <span className={styles.indexTitle}>More Open Source</span>
            </div>
            <ul className={styles.indexList}>
              {indexProjects.map((project) => (
                <li key={project.title} className={styles.indexRow}>
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.indexLink}
                  >
                    <div className={styles.indexMain}>
                      <div className={styles.indexTitleRow}>
                        <span className={styles.indexName}>{project.title}</span>
                        <span className={styles.indexCategory}>{project.category}</span>
                      </div>
                      <p className={styles.indexDesc}>{project.description}</p>
                    </div>
                    <div className={styles.indexRight}>
                      <div className={styles.indexTags}>
                        {project.skills.slice(0, 2).map((skill) => (
                          <span key={skill} className={styles.indexTag}>
                            {skill}
                          </span>
                        ))}
                      </div>
                      <span className={styles.indexArrow} aria-hidden="true">
                        <Icon name="ArrowUpRight" size={16} />
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <CaseStudyDrawer
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onNext={
          nextCaseProject ? () => setActiveCaseStudy(nextCaseProject) : undefined
        }
        nextTitle={nextCaseProject?.title}
      />
    </section>
  );
};
