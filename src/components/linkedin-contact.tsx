import { contact } from "@/data/portfolio";

export function LinkedInContact({ lang }: { lang: "en" | "zh" }) {
  const label = lang === "en" ? "Visit my LinkedIn profile (opens in a new tab)" : "访问我的 LinkedIn 主页（在新标签页打开）";
  const logo = <svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="2" fill="#0A66C2"/><path fill="#fff" d="M5 9h3v10H5V9Zm1.5-4.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM10 9h2.9v1.4h.1c.4-.8 1.4-1.7 3-1.7 3.2 0 3.8 2.1 3.8 4.8V19h-3v-4.9c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7v5H10V9Z"/></svg>;
  return contact.linkedin
    ? <a className="linkedin-contact" href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label={label} title="LinkedIn">{logo}</a>
    : <button className="linkedin-contact" disabled aria-label={lang === "en" ? "LinkedIn profile link coming soon" : "LinkedIn 主页链接待添加"} title={lang === "en" ? "LinkedIn profile link coming soon" : "LinkedIn 主页链接待添加"}>{logo}</button>;
}

export function AcademicProfileLinks({ lang }: { lang: "en" | "zh" }) {
  const profiles = [
    {
      name: "Scopus",
      href: contact.scopus,
      // Source: https://github.com/simple-icons/simple-icons/blob/develop/icons/scopus.svg
      logo: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#E9711C" d="M24 19.059l-.14-1.777c-1.426.772-2.945 1.076-4.465 1.076-3.319 0-5.96-2.782-5.96-6.475 0-3.903 2.595-6.31 5.633-6.31 1.917 0 3.39.303 4.792 1.075L24 4.895c-1.286-.608-2.337-.889-4.698-.889-4.534 0-7.97 3.53-7.97 8.017 0 5.12 4.09 7.924 7.9 7.924 1.916 0 3.506-.257 4.768-.888zm-14.954-3.46c0-2.22-1.964-3.225-3.857-4.347C3.716 10.364 2.15 9.756 2.15 8.12c0-1.215.889-2.548 2.642-2.548 1.519 0 2.57.234 3.903 1.029l.117-1.847c-1.239-.514-2.127-.748-4.137-.748C1.8 4.006.047 5.876.047 8.26c0 2.384 2.103 3.413 4.02 4.581 1.426.865 2.922 1.45 2.922 2.992 0 1.496-1.333 2.571-2.922 2.571-1.566 0-2.594-.35-3.786-1.075L0 19.176c1.215.56 2.454.818 4.16.818 2.385 0 4.885-1.473 4.885-4.395z"/></svg>,
    },
    {
      name: "ORCID",
      href: contact.orcid,
      // Source: https://github.com/ORCID/ORCID-Source/blob/main/orcid-web/src/main/webapp/static/img/id-icon.svg
      logo: <svg viewBox="0 0 256 256" aria-hidden="true"><path fill="#A6CE39" d="M256,128c0,70.7-57.3,128-128,128C57.3,256,0,198.7,0,128C0,57.3,57.3,0,128,0C198.7,0,256,57.3,256,128z"/><g fill="#FFFFFF"><path d="M86.3,186.2H70.9V79.1h15.4v48.4V186.2z"/><path d="M108.9,79.1h41.6c39.6,0,57,28.3,57,53.6c0,27.5-21.5,53.6-56.8,53.6h-41.8V79.1z M124.3,172.4h24.5c34.9,0,42.9-26.5,42.9-39.7c0-21.5-13.7-39.7-43.7-39.7h-23.7V172.4z"/><path d="M88.7,56.8c0,5.5-4.5,10.1-10.1,10.1c-5.6,0-10.1-4.6-10.1-10.1c0-5.6,4.5-10.1,10.1-10.1C84.2,46.7,88.7,51.3,88.7,56.8z"/></g></svg>,
    },
  ];

  return <>{profiles.map(profile => <a className="profile-contact" key={profile.name} href={profile.href} target="_blank" rel="noopener noreferrer" aria-label={lang === "en" ? `Visit my ${profile.name} profile (opens in a new tab)` : `访问我的 ${profile.name} 主页（在新标签页打开）`} title={profile.name}>{profile.logo}</a>)}</>;
}
