/* eslint-disable @next/next/no-img-element -- This portfolio uses native image URLs. */
import { imgSrc } from "@/lib/assets";
import { SwipeRail } from "@/components/interactive-details";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { certificates, gallery } from "@/data/portfolio";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
type Props = { lang: "en" | "zh" };
export function MotionEffects() {
 useEffect(()=>{
  const nodes = document.querySelectorAll(".content-section, .contact-section");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("revealed");observer.unobserve(entry.target);}}),{threshold:0.06});
  nodes.forEach(node=>{node.classList.add("reveal-ready");observer.observe(node);});
  return ()=>{observer.disconnect();nodes.forEach(node=>node.classList.remove("reveal-ready"));};
 },[]);
 return null;
}
function Heading({title,subtitle}:{number?:string;title:string;subtitle:string}) {return <div className="section-title"><div><h2>{title}<span className="heading-dot">.</span></h2></div><p>{subtitle}</p></div>;}
export function Certificates({lang}:Props) {
 const [flipped,setFlipped]=useState<string[]>([]);
 const t=(en:string,zh:string)=>lang==="en"?en:zh;
 return <section id="certificates" className="content-section certificates-section" aria-label={t("Certificates","证书")}>
  <Heading title={t("Certificates","证书")} subtitle={t("Verified qualifications and continued learning.","专业资质与持续学习。")}/>
  <SwipeRail label={t("certificates","证书")} lang={lang}>
   {certificates.map(c=>{
    const back=flipped.includes(c.id);
    return <button key={c.id} className={`certificate-card ${back?"is-flipped":""}`} aria-pressed={back} aria-label={`${t("Flip certificate","翻转证书")}: ${c.title[lang]}`} onClick={()=>setFlipped(previous=>back?previous.filter(id=>id!==c.id):[...previous,c.id])}>
     <span className="certificate-inner">
      <span className="certificate-face certificate-front" aria-hidden={back}>
       <img src={imgSrc(c.image)} alt={c.title[lang]} width={800} height={560} loading="lazy"/>
       <span className="flip-hint"><span>{c.title[lang]}</span><span>{t("View details","查看详情")}<RotateCcw size={13}/></span></span>
      </span>
      <span className="certificate-face certificate-back" aria-hidden={!back}>
       <strong>{c.title[lang]}</strong>
       <span className="certificate-description">{c.description[lang]}</span>
       <span className="flip-hint"><span>{t("Qualification","资质证书")}</span><span>{t("Back","返回")}<RotateCcw size={13}/></span></span>
      </span>
     </span>
    </button>;
   })}
  </SwipeRail>
 </section>;
}
export function Gallery({lang}:Props) {
 const [selected,setSelected]=useState<number|null>(null);
 const t=(en:string,zh:string)=>lang==="en"?en:zh;
 const swipeStart=useRef({x:0,y:0});
 const current=selected===null?null:gallery[selected];
 return <section id="gallery" className="content-section" aria-label={t("Gallery","相册")}><Heading number="08 / 影" title={t("A few moments, collected","收藏一些瞬间")} subtitle={t("Gallery / Places, processes, and small inspirations.","相册 / 地点、过程与微小的灵感。")}/><SwipeRail label={t("gallery","相册")} lang={lang}>{gallery.map((item,i)=><button className="gallery-card" key={item.id} onClick={()=>setSelected(i)} aria-label={t(`Open image: ${item.title.en}`,`打开图片：${item.title.zh}`)}><div className="gallery-image"><img src={imgSrc(item.image)} alt={item.description[lang]} width={600} height={700} loading="lazy"/><span className="gallery-zoom"></span></div><span className="gallery-caption"><span>{item.title[lang]}</span><small>{String(i+1).padStart(2,"0")}</small></span></button>)}</SwipeRail><Dialog open={current!==null} onOpenChange={open=>{if(!open)setSelected(null);}}>{current&&<DialogContent closeLabel={t("Close gallery","关闭相册")} className="gallery-dialog" onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();setSelected(((selected??0)+(e.key==="ArrowRight"?1:-1)+gallery.length)%gallery.length);}}}><img src={imgSrc(current.image)} alt={current.description[lang]} width={600} height={700} className="gallery-full-image" onTouchStart={e=>{swipeStart.current={x:e.touches[0].clientX,y:e.touches[0].clientY};}} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-swipeStart.current.x;const dy=e.changedTouches[0].clientY-swipeStart.current.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))setSelected(((selected??0)+(dx<0?1:-1)+gallery.length)%gallery.length);}}/><div className="gallery-dialog-caption"><div><DialogTitle>{current.title[lang]}</DialogTitle><DialogDescription>{current.description[lang]}</DialogDescription></div><div className="gallery-paging"><Button variant="outline" size="icon" aria-label={t("Previous image","上一张")} onClick={()=>setSelected(((selected??0)-1+gallery.length)%gallery.length)}><ChevronLeft/></Button><span aria-live="polite">{(selected??0)+1} / {gallery.length}</span><Button variant="outline" size="icon" aria-label={t("Next image","下一张")} onClick={()=>setSelected(((selected??0)+1)%gallery.length)}><ChevronRight/></Button></div></div></DialogContent>}</Dialog></section>;
}
