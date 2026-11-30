/* eslint-disable @next/next/no-img-element -- This portfolio uses native image URLs. */
import Head from "next/head";
import { SpeechReader } from "@/components/speech-reader";
import { WorkProjects } from "@/components/work-projects";
import { HeroIntroduction } from "@/components/hero-introduction";
import {
  IconContact,
  InteractivePortrait,
  WorthWatching,
} from "@/components/interactive-details";
import { Certificates, Gallery, MotionEffects } from "@/components/portfolio-extras";
import { imgSrc } from "@/lib/assets";
import { useEffect, useState } from "react";
import { ArrowDown, Menu, X, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  profile,
  education,
  experience,
  publications,
  projects,
  type Localized,
} from "@/data/portfolio";

type Detail = { title: string; description: Localized; tags?: string[] };
const sections = [
  "education",
  "experience",
  "work-projects",
  "research",
  "projects",
  "certificates",
  "gallery",
  "contact",
];
const labels: Record<string, Localized> = {
  education: { en: "Education", zh: "教育" },
  research: { en: "Research", zh: "研究" },
  experience: { en: "Experience", zh: "经历" },
  "work-projects": { en: "Work Projects", zh: "工作项目" },
  projects: { en: "Projects", zh: "项目" },
  certificates: { en: "Certificates", zh: "证书" },
  gallery: { en: "Gallery", zh: "相册" },
  contact: { en: "Contact", zh: "联系" },
};
export default function Home() {
  const [lang, setLang] = useState<"en" | "zh">("en");
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("all");
  const [paper, setPaper] = useState<string | null>(null);
  const [detail, setDetail] = useState<Detail | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio-language");
      if (saved === "zh" || saved === "en") {
        setLang(saved);
        document.documentElement.lang = saved === "zh" ? "zh-CN" : "en";
      }
    } catch {}
  }, []);
  function changeLanguage(next: "en" | "zh") {
    setLang(next);
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
    try {
      localStorage.setItem("portfolio-language", next);
    } catch {}
  }
  const t = (en: string, zh: string) => (lang === "en" ? en : zh);
  const l = (value: Localized) => value[lang];
  function SectionTitle({
    id,
    title,
    subtitle,
  }: {
    id: string;
    title: string;
    subtitle: string;
  }) {
    return (
      <div className="section-title">
        <div>
          <h2 id={`${id}-heading`}>
            {title}
            <span className="heading-dot">.</span>
          </h2>
        </div>
        <p>{subtitle}</p>
      </div>
    );
  }
  return (
    <>
      <SpeechReader />
      <Head>
        <title>
          {t(
            `${profile.name} — AI, Research & Design`,
            `${profile.chineseName} — 人工智能、研究与设计`,
          )}
        </title>
        <meta
          name="description"
          content={t(
            "A personal portfolio at the intersection of artificial intelligence, research, and thoughtful design.",
            "探索人工智能、研究与用心设计的个人作品集。",
          )}
        />
        <meta name="theme-color" content="#ffffff" />
      </Head>
      <div className={`portfolio ${lang === "zh" ? "language-zh" : ""}`}>
        <header className="header">
          <a href="#home" className="brand" aria-label={t("Home", "首页")}>
            <span className="seal">思</span>
            <span>
              {t(profile.name, profile.chineseName)}
              <small>{t("A PERSONAL EXPLORATION", "一场关于创造的探索")}</small>
            </span>
          </a>
          <nav aria-label={t("Main navigation", "主导航")}>
            {sections.map((id) => (
              <a href={`#${id}`} key={id}>
                {l(labels[id])}
              </a>
            ))}
          </nav>
          <div className="header-tools">
            <div
              className="language-switch"
              role="group"
              aria-label={t("Language", "语言")}
            >
              <button
                aria-pressed={lang === "en"}
                onClick={() => changeLanguage("en")}
              >
                EN
              </button>
              <span>/</span>
              <button
                aria-pressed={lang === "zh"}
                onClick={() => changeLanguage("zh")}
              >
                中文
              </button>
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="mobile-toggle"
              aria-expanded={menu}
              aria-controls="mobile-navigation"
              aria-label={t("Toggle navigation", "切换导航")}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </header>
        {menu && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label={t("Mobile navigation", "移动导航")}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setMenu(false);
                document
                  .querySelector<HTMLButtonElement>(".mobile-toggle")
                  ?.focus();
              }
            }}
          >
            <span className="mobile-nav-intro">
              {t("EXPLORE / 目录", "目录 / EXPLORE")}
            </span>
            {sections.map((id, i) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                <span className="menu-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{l(labels[id])}</span>
                <span className="menu-secondary" aria-hidden="true">
                  {lang === "en" ? labels[id].zh : labels[id].en}
                </span>
              </a>
            ))}
          </nav>
        )}
        <main>
          <section id="home" className="hero">
            <HeroIntroduction lang={lang} />
            <InteractivePortrait lang={lang} />
          </section>
          <div className="interest-line">
            <span>{t("CURRENT FOCUS", "当下关注")}</span>
            <div>
              {t("Machine learning", "机器学习")}
              <i /> {t("LLM", "大语言模型")}
              <i /> {t("High Precision Technology", "高精度技术")}
              <i /> {t("Digital Image Processing", "数字图像处理")}
              <i /> {t("System Engineering", "系统开发")}
            </div>
            <a
              href="#education"
              aria-label={t("Explore education", "查看教育背景")}
            >
              <ArrowDown size={17} />
            </a>
          </div>
          <section
            id="education"
            aria-labelledby="education-heading"
            className="content-section"
          >
            <SectionTitle
              id="education"
              title={t("Education", "教育经历")}
              subtitle={t(
                "Education / The foundations I build on.",
                "教育背景 / 构筑知识与能力的基石",
              )}
            />
            <div className="timeline">
              {education.map((e) => (
                <article className="timeline-row" key={e.date}>
                  <span className="date">{e.date}</span>
                  <div>
                    <h3>{l(e.title)}</h3>
                    <span className="institution">{l(e.place)}</span>
                    <p>{l(e.description)}</p>
                  </div>
                  <img
                    className="school-logo"
                    src={imgSrc(e.logo)}
                    alt={t("School logo placeholder", "学校标志占位图")}
                    width={64}
                    height={64}
                    loading="lazy"
                  />
                </article>
              ))}
            </div>
          </section>
          <section
            id="experience"
            aria-labelledby="experience-heading"
            className="content-section"
          >
            <SectionTitle
              id="experience"
              title={t("Experience", "工作经历")}
              subtitle={t(
                "Experience / Ideas meet the real world.",
                "实践经历 / 让想法走进真实世界。",
              )}
            />
            <div className="timeline">
              {experience.map((e) => (
                <article className="timeline-row" key={e.date}>
                  <span className="date">{e.date}</span>
                  <div>
                    <h3>{l(e.title)}</h3>
                    <span className="institution">{l(e.place)}</span>
                    <p>{l(e.description)}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <WorkProjects lang={lang} />
          <section
            id="research"
            aria-labelledby="research-heading"
            className="content-section"
          >
            <SectionTitle
              id="research"
              title={t("Research and Publications", "研究与发表")}
              subtitle={t(
                "Research & publications from curiosity to understanding.",
                "研究与发表 / 从好奇走向理解。",
              )}
            />
            {publications.map((p) => (
              <article className="paper" key={p.id}>
                <button
                  aria-expanded={paper === p.id}
                  aria-controls={`paper-${p.id}`}
                  onClick={() => setPaper(paper === p.id ? null : p.id)}
                >
                  <span className="paper-number">[{p.id}]</span>
                  <div>
                    <span className="eyebrow">
                      {l(p.category)} · {p.year}
                    </span>
                    <h3>{l(p.title)}</h3>
                    <p>
                      {t(
                        "Sindhu Nugroho (First Author) · Chongqing, China",
                        "辛远川（第一作者） · 重庆，中国",
                      )}
                    </p>
                  </div>
                  <span className="paper-toggle">
                    {paper === p.id ? <Minus size={19} /> : <Plus size={19} />}
                  </span>
                </button>
                {paper === p.id && (
                  <div className="paper-abstract" id={`paper-${p.id}`}>
                    <span className="eyebrow">
                      {t("ABSTRACT / SAMPLE", "摘要 / 示例")}
                    </span>
                    <p>{l(p.description)}</p>
                  </div>
                )}
              </article>
            ))}
          </section>
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="content-section"
          >
            <SectionTitle
              id="projects"
              title={t("Projects & Development", "项目与开发经验")}
              subtitle={t(
                "SELECTED WORK & ENGINEERING",
                "精选项目与工程实践",
              )}
            />
            <div className="project-toolbar">
              <div
                className="filters"
                aria-label={t("Filter projects", "筛选项目")}
              >
                {[
                  { id: "all", en: "All projects", zh: "全部项目" },
                  { id: "ai", en: "AI & research", zh: "AI 与研究" },
                  { id: "design", en: "Design & code", zh: "设计与代码" },
                ].map((f) => (
                  <button
                    key={f.id}
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                  >
                    {l(f)}
                  </button>
                ))}
              </div>
              <span className="eyebrow">
                {t("CONCEPT COLLECTION", "概念作品集")} / 2026
              </span>
            </div>
            <div className="project-grid">
              {projects
                .filter((p) => filter === "all" || p.type === filter)
                .map((p) => (
                  <button
                    key={p.id}
                    className="project-card"
                    onClick={() =>
                      setDetail({
                        title: p.name,
                        description: p.description,
                        tags: p.tags,
                      })
                    }
                    aria-label={t(`Explore ${p.name}`, `查看 ${p.name}`)}
                  >
                    <div className={`project-art ${p.type}`}>
                      <img
                        className="project-image"
                        src={imgSrc(p.image)}
                        alt={l(p.title)}
                        width={1900}
                        height={826}
                        loading="lazy"
                      />
                      <span className="art-label">
                        {p.id} / {l(p.category)}
                      </span>
                      {/* <span className="art-bottom"> */}
                        {/* {t("INDEPENDENT CONCEPT", "独立概念项目")} */}
                      {/* </span> */}
                    </div>
                    <div className="project-meta">
                      <div>
                        <h3>{p.name}</h3>
                        <p>{l(p.title)}</p>
                      </div>
                      <span className="circle-arrow"></span>
                    </div>
                  </button>
                ))}
            </div>
          </section>
          <Certificates lang={lang} />
          <Gallery lang={lang} />
          <WorthWatching lang={lang} />
          <IconContact lang={lang} />
          <MotionEffects />
        </main>
        <footer>
          <a href="#home" className="footer-brand">
            知行合一<span>© 2026 {t(profile.name, profile.chineseName)}</span>
          </a>
          <p>
            {t(
              "All rights reserved",
              "保留一切权利",
            )}
          </p>
          <a href="#home">{t("Back to top", "返回顶部")}</a>
        </footer>
      </div>
      <Dialog
        open={!!detail}
        onOpenChange={(open) => {
          if (!open) setDetail(null);
        }}
      >
        {detail && (
          <DialogContent>
            <span className="eyebrow">
              {t("SELECTED WORK / CONCEPT", "精选作品 / 概念")}
            </span>
            <DialogTitle className="mt-5 text-3xl font-medium">
              {detail.title}
            </DialogTitle>
            <DialogDescription className="mt-6 leading-8 text-muted-foreground">
              {l(detail.description)}
            </DialogDescription>
            {detail.tags && (
              <div className="tags">
                {detail.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            )}
            <Button
              className="mt-8"
              onClick={() => {
                setDetail(null);
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {t("Discuss an idea", "交流想法")}
            </Button>
          </DialogContent>
        )}
      </Dialog>
      <span role="status" className="sr-only"></span>
    </>
  );
}
