import { workProjects } from "@/data/portfolio";

export function WorkProjects({ lang }: { lang: "en" | "zh" }) {
  const t = (en: string, zh: string) => (lang === "en" ? en : zh);

  return (
    <section
      id="work-projects"
      className="content-section work-projects"
      aria-labelledby="work-projects-heading"
    >
      <div className="section-title">
        <div>
          <h2 id="work-projects-heading">
            {t("Work Projects", "工作项目")}
            <span className="heading-dot">.</span>
          </h2>
        </div>
        <p>{t("From responsibility to delivery.", "从职责到成果。")}</p>
      </div>
      <div className="timeline">
        {workProjects.map((project, index) => (
          <article className="timeline-row work-project-row" key={project.id}>
            <span className="work-project-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="work-project-detail">
              <h3>{project.title[lang]}</h3>
              <span className="institution">{project.place[lang]}</span>
              <p>{project.description[lang]}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
