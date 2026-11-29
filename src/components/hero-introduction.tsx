import { profile } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
export function HeroIntroduction({lang}:{lang:"en"|"zh"}) {
 const t=(en:string,zh:string)=>lang==="en"?en:zh;
 const name=lang==="en"?profile.name:profile.chineseName;
 return <div className="hero-copy personal-hero" key={lang}><h1 className="personal-title"><span className="hero-greeting">{t("Hello, I’m","你好，我是")}</span><span className="animated-name" aria-label={name}>{name.split(" ").map((word,i)=><span className="name-word" aria-hidden="true" style={{animationDelay:`${i*110+100}ms`}} key={`${word}-${i}`}>{word}{" "}</span>)}</span></h1><div className="hero-interests"><span>{t("AI & research","人工智能与研究")}</span><i/><span>{t("Thoughtful design","用心设计")}</span></div><p>{t("Welcome to my corner of the web. I explore the connections between technology, research, and design — learning by building, and finding meaning in the details.","欢迎来到我的个人空间。我探索技术、研究与设计之间的联系，在实践中学习，在细节中寻找意义。")}</p><div className="hero-actions"><Button asChild><a href="#projects">{t("Explore my projects","探索我的项目")}</a></Button><a href="#contact" className="text-link">{t("Let’s connect","与我联系")}</a></div><div className="hero-signature"><span>知 · 行 · 创</span><span>{t("LEARN. BUILD. REIMAGINE.","在学习中探索，在创造中前行。")}</span></div></div>;
}
