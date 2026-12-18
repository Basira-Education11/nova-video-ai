import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import { ImageStudio, PdfStudio } from "./CreativeTools.jsx";
import { AssistantStudio } from "./AssistantStudio.jsx";
import { EngineSelector } from "./EngineSelector.jsx";

const copy = {
  en: {
    home:"Home", studio:"AI Studio", projects:"My Projects", plans:"Plans", settings:"Settings",
    welcome:"Your imagination has no limits.", subtitle:"Turn your ideas into extraordinary visual stories.",
    create:"Create a video", choose:"What would you like to create?", recent:"Recent projects", all:"View all",
    title:"Project title", prompt:"Describe your video idea", engineTitle:"Video engine", engineNote:"Choose a provider. Real generation will activate after a secure API connection.", hint:"Describe the story, scenes, characters and atmosphere...",
    category:"Video category", style:"Visual style", language:"Video language", duration:"Target duration",
    build:"Create storyboard", storyboard:"Your storyboard", save:"Save project", back:"Back to studio",
    free:"Free workspace", demo:"Prototype mode", noProjects:"No projects yet. Create your first story.",
    cinema:"Cinematic", documentary:"Documentary", educational:"Educational", advertisement:"Advertisement",
    animation:"Animation", social:"Social media", realistic:"Realistic", fantasy:"Fantasy", anime:"Anime", cartoon:"Cartoon",
    scene:"Scene", draft:"Draft", open:"Open", remove:"Delete", emptyPrompt:"Please describe your video idea first.",
    plansTitle:"Simple plans", plansText:"NOVA is free during the prototype phase. Paid plans will be introduced only after real video generation is available.",
    settingsText:"Your language preference and projects are stored in this browser on this device.",
    localNotice:"Prototype: storyboard planning only. No AI video is generated in this version.",
    footer:"Made with imagination by NOVA", ar:"العربية", en:"English", minutes:"seconds",
    duration15:"15 seconds", duration30:"30 seconds", duration60:"1 minute", duration180:"3 minutes",
    generated:"Storyboard draft created", noRender:"This is a storyboard draft, not a rendered video."
  },
  ar: {
    home:"الرئيسية", studio:"استوديو AI", projects:"مشاريعي", plans:"الباقات", settings:"الإعدادات",
    welcome:"خيالك ليس له حدود.", subtitle:"حوّل أفكارك إلى قصص مرئية استثنائية.",
    create:"اصنع فيديو", choose:"ماذا تريد أن تصنع؟", recent:"أحدث المشاريع", all:"عرض الكل",
    title:"اسم المشروع", prompt:"صف فكرة الفيديو", engineTitle:"محرك الفيديو", engineNote:"اختاري المحرك المناسب. سيبدأ التوليد الحقيقي بعد ربط API آمن.", hint:"اكتب القصة والمشاهد والشخصيات والأجواء التي تتخيلها...",
    category:"نوع الفيديو", style:"الأسلوب البصري", language:"لغة الفيديو", duration:"المدة المستهدفة",
    build:"إنشاء مخطط المشاهد", storyboard:"مخطط الفيديو", save:"حفظ المشروع", back:"العودة للاستوديو",
    free:"مساحة مجانية", demo:"نسخة تجريبية", noProjects:"لا توجد مشاريع بعد. ابدأ أول قصة.",
    cinema:"سينمائي", documentary:"وثائقي", educational:"تعليمي", advertisement:"إعلاني",
    animation:"أنيميشن", social:"سوشيال ميديا", realistic:"واقعي", fantasy:"خيالي", anime:"أنمي", cartoon:"كرتوني",
    scene:"المشهد", draft:"مسودة", open:"فتح", remove:"حذف", emptyPrompt:"اكتبي فكرة الفيديو أولًا.",
    plansTitle:"باقات بسيطة", plansText:"NOVA مجانية خلال مرحلة النموذج الأولي. سنضيف الباقات المدفوعة بعد توفير توليد فيديو حقيقي.",
    settingsText:"يتم حفظ اللغة والمشاريع في هذا المتصفح على هذا الجهاز.",
    localNotice:"نسخة تجريبية: تخطيط المشاهد فقط. لا يتم توليد فيديو بالذكاء الاصطناعي في هذه النسخة.",
    footer:"صُنع بالخيال بواسطة NOVA", ar:"العربية", en:"English", minutes:"ثانية",
    duration15:"15 ثانية", duration30:"30 ثانية", duration60:"دقيقة واحدة", duration180:"3 دقائق",
    generated:"تم إنشاء مسودة مخطط المشاهد", noRender:"هذا مخطط مشاهد وليس فيديو نهائيًا."
  }
};

const categories = ["cinema","documentary","educational","advertisement","animation","social"];
const styles = ["cinematic","realistic","fantasy","anime","cartoon"];
const icons = {cinema:"🎬",documentary:"🌍",educational:"🎓",advertisement:"📢",animation:"🎨",social:"📱",cinematic:"🎥",realistic:"📸",fantasy:"✨",anime:"🌸",cartoon:"🖍️"};
const initialProjects = [];

function readProjects() {
  try {
    const saved = window.localStorage.getItem("nova-projects");
    const parsed = saved ? JSON.parse(saved) : initialProjects;
    return Array.isArray(parsed) ? parsed : initialProjects;
  } catch {
    return initialProjects;
  }
}

function writeProjects(projects) {
  try { window.localStorage.setItem("nova-projects", JSON.stringify(projects)); }
  catch (error) { console.warn("NOVA could not save projects on this device.", error); }
}

function makeScenes(prompt, rtl) {
  const lines = prompt.split(/[.!؟?\n]+/).map(s=>s.trim()).filter(Boolean);
  const descriptions = lines.length > 1 ? lines : rtl
    ? [prompt,"تتطور الأحداث وتظهر التفاصيل الرئيسية.","نهاية مؤثرة تلخص رسالة الفيديو."]
    : [prompt,"The story develops and reveals its key details.","A memorable ending that delivers the message."];
  return descriptions.slice(0,8).map((description,i)=>({
    number:i+1,description,
    shot:i===0?(rtl?"لقطة افتتاحية واسعة":"Wide establishing shot"):i===descriptions.length-1?(rtl?"لقطة ختامية":"Cinematic closing shot"):(rtl?"لقطة متوسطة متحركة":"Moving medium shot")
  }));
}

export default function App(){
  const [lang,setLang]=useState("ar");
  const [page,setPage]=useState("home");
  const [projects,setProjects]=useState(readProjects);
  const [form,setForm]=useState({title:"",prompt:"",category:"cinema",style:"cinematic",videoLanguage:"ar",duration:"30",engine:"pixverse"});
  const [draft,setDraft]=useState(null);
  const [designSeed,setDesignSeed]=useState(null);
  const t=copy[lang],rtl=lang==="ar";
  useEffect(()=>{writeProjects(projects)},[projects]);
  useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=rtl?"rtl":"ltr"},[lang,rtl]);
  const set=(key,value)=>setForm(old=>({...old,[key]:value}));
  const categoryLabel=id=>t[id]||id;
  const totalScenes=useMemo(()=>draft?.scenes?.length||0,[draft]);

  function build(){
    if(!form.prompt.trim()){alert(t.emptyPrompt);return}
    setDraft({...form,title:form.title.trim()||(rtl?"مشروعي الجديد":"My new project"),scenes:makeScenes(form.prompt,rtl)});
    setPage("storyboard");
  }
  function save(){
    if(!draft)return;
    const item={...draft,id:Date.now(),status:"Draft",createdAt:new Date().toISOString()};
    setProjects(old=>[item,...old]);setDraft(null);setPage("projects");
  }
  function openProject(item){setDraft(item);setPage("storyboard")}
  function removeProject(id){
    if(window.confirm(rtl?"هل تريد حذف هذا المشروع؟":"Delete this project?"))
      setProjects(old=>old.filter(p=>p.id!==id));
  }

  return <div className="nova" dir={rtl?"rtl":"ltr"}>
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">✦</div><div><b>NOVA</b><small>VIDEO AI</small></div></div>
      <div className="nav-caption">WORKSPACE</div>
      {[["home","⌂",t.home],["assistant","✦",rtl?"المساعد الذكي":"AI Assistant"],["studio","✧",t.studio],["images","▧",rtl?"استوديو الصور":"Image Studio"],["pdf","▤",rtl?"ملفات PDF":"PDF Studio"],["projects","▤",t.projects],["plans","◇",t.plans],["settings","⚙",t.settings]].map(([id,ico,label])=>
        <button key={id} className={page===id?"nav active":"nav"} onClick={()=>setPage(id)}><span>{ico}</span>{label}</button>)}
      <div className="sidebar-bottom"><div className="free-box"><b>✦ {t.free}</b><p>{t.demo}</p><div className="meter"><i/></div></div><small className="copyright">NOVA VIDEO AI · 2026</small></div>
    </aside>

    <main className="main">
      <header className="topbar"><span className="top-name">✦ NOVA VIDEO AI</span><div className="top-actions">
        <button className="language" onClick={()=>setLang(lang==="ar"?"en":"ar")}>🌐 {lang==="ar"?t.en:t.ar}</button><div className="avatar">N</div>
      </div></header>

      {page==="home"&&<section className="content">
        <div className="hero"><div className="hero-copy"><span className="eyebrow">✦ THE FUTURE OF VIDEO CREATION</span><h1>{t.welcome}</h1><p>{t.subtitle}</p><button className="primary" onClick={()=>setPage("studio")}>✦ {t.create}</button></div><div className="hero-star">✦</div></div>
        <div className="section-head"><h2>{t.choose}</h2></div>
        <div className="category-grid">{categories.map(id=><button className="category" key={id} onClick={()=>{set("category",id);setPage("studio")}}><span>{icons[id]}</span><b>{t[id]}</b><i>↗</i></button>)}</div>
        <div className="section-head"><h2>{t.recent}</h2><button className="link-btn" onClick={()=>setPage("projects")}>{t.all} ↗</button></div>
        <ProjectGrid projects={projects.slice(0,3)} open={openProject} remove={removeProject} t={t}/>
      </section>}

      {page==="studio"&&<section className="content"><div className="page-heading"><span className="eyebrow">NOVA CREATIVE STUDIO</span><h1>{t.create}</h1><p>{t.subtitle}</p></div>
        <div className="engine-section"><div className="engine-heading"><label>{t.engineTitle}</label><p>{t.engineNote}</p></div><EngineSelector value={form.engine} onChange={value=>set("engine",value)} rtl={rtl}/></div><div className="studio-layout"><div className="form-panel">
          <label>{t.title}</label><input value={form.title} onChange={e=>set("title",e.target.value)} placeholder={rtl?"مثلاً: رحلة إلى المستقبل":"e.g. A journey into the future"}/>
          <label>{t.prompt}</label><textarea rows="6" value={form.prompt} onChange={e=>set("prompt",e.target.value)} placeholder={t.hint}/>
          <label>{t.category}</label><div className="choice-grid">{categories.map(id=><button key={id} className={form.category===id?"choice selected":"choice"} onClick={()=>set("category",id)}>{icons[id]} {t[id]}</button>)}</div>
          <label>{t.style}</label><div className="choice-grid">{styles.map(id=><button key={id} className={form.style===id?"choice selected":"choice"} onClick={()=>set("style",id)}>{icons[id]} {t[id]}</button>)}</div>
          <label>{t.language}</label><select value={form.videoLanguage} onChange={e=>set("videoLanguage",e.target.value)}><option value="ar">العربية</option><option value="en">English</option><option value="both">Arabic + English</option></select>
          <label>{t.duration}</label><select value={form.duration} onChange={e=>set("duration",e.target.value)}><option value="15">{t.duration15}</option><option value="30">{t.duration30}</option><option value="60">{t.duration60}</option><option value="180">{t.duration180}</option></select>
          <button className="primary full" onClick={build}>✦ {t.build}</button><p className="notice">{t.localNotice}</p>
        </div><aside className="preview"><div className="preview-symbol">✦</div><h3>NOVA STORY ENGINE</h3><p>{rtl?"ابدأ بكتابة فكرتك وسنرتبها في مشاهد واضحة.":"Describe your idea and organize it into clear scenes."}</p><div>✓ {rtl?"تقسيم المشاهد":"Scene planning"}</div><div>✓ {rtl?"تنظيم القصة":"Story structure"}</div><div>✓ {rtl?"اختيار الأسلوب":"Visual style"}</div></aside></div>
      </section>}

      {page==="assistant"&&<section className="content"><div className="page-heading"><span className="eyebrow">NOVA AI COMMAND CENTER</span><h1>{rtl?"مساعد NOVA الذكي":"NOVA AI Assistant"}</h1><p>{rtl?"اكتبي ما تريدين تنفيذه، وسيحوّل المساعد طلبك إلى مشروع قابل للتعديل.":"Describe what you want to create and NOVA will turn it into an editable project."}</p></div><AssistantStudio rtl={rtl} onDesign={seed=>{setDesignSeed(seed);setPage("images")}} onPdf={seed=>{setPage("pdf")}}/></section>}

      {page==="images"&&<section className="content"><div className="page-heading"><span className="eyebrow">NOVA CREATIVE LAB</span><h1>{rtl?"استوديو الصور والتصميم":"Image & Design Studio"}</h1><p>{rtl?"ارفعي صورة، أضيفي عنوانًا وخلفية، ثم احفظي التصميم على جهازك.":"Upload an image, add a title and background, then export your design."}</p></div><ImageStudio rtl={rtl} initialDraft={designSeed}/></section>}
      {page==="pdf"&&<section className="content"><div className="page-heading"><span className="eyebrow">NOVA DOCUMENT LAB</span><h1>{rtl?"استوديو المستندات PDF":"PDF & Documents Studio"}</h1><p>{rtl?"أنشئي مستندًا منسقًا واطبعيه أو احفظيه بصيغة PDF من جهازك.":"Create a formatted document and save it as a PDF using your device."}</p></div><PdfStudio rtl={rtl}/></section>}

      {page==="storyboard"&&draft&&<section className="content"><button className="link-btn" onClick={()=>setPage("studio")}>← {t.back}</button><div className="page-heading"><span className="eyebrow">NOVA STORY ENGINE · {totalScenes} SCENES</span><h1>{t.storyboard}</h1><p>{draft.title}</p></div>
        <div className="scene-list">{draft.scenes.map(scene=><article className="scene" key={scene.number}><div className="scene-no">{String(scene.number).padStart(2,"0")}</div><div><span className="eyebrow">{t.scene} {scene.number}</span><h3>{scene.description}</h3><p>🎥 {scene.shot}</p></div></article>)}</div>
        <p className="notice">{t.noRender}</p><button className="primary" onClick={save}>✦ {t.save}</button>
      </section>}

      {page==="projects"&&<section className="content"><div className="page-heading"><span className="eyebrow">YOUR CREATIVE LIBRARY</span><h1>{t.projects}</h1></div><ProjectGrid projects={projects} open={openProject} remove={removeProject} t={t}/>{projects.length===0&&<p className="empty">{t.noProjects}</p>}<button className="primary" onClick={()=>setPage("studio")}>+ {t.create}</button></section>}

      {page==="plans"&&<section className="content"><div className="page-heading"><span className="eyebrow">NOVA MEMBERSHIP</span><h1>{t.plansTitle}</h1><p>{t.plansText}</p></div><div className="plan-card"><span className="eyebrow">CURRENT PLAN</span><h2>{t.free}</h2><strong>0 EGP</strong><p>{t.localNotice}</p><span className="plan-pill">FREE PROTOTYPE</span></div></section>}

      {page==="settings"&&<section className="content"><div className="page-heading"><span className="eyebrow">PREFERENCES</span><h1>{t.settings}</h1><p>{t.settingsText}</p></div><div className="form-panel settings-panel"><label>{rtl?"لغة المنصة":"Platform language"}</label><button className="choice" onClick={()=>setLang(lang==="ar"?"en":"ar")}>🌐 {rtl?"العربية":"English"}</button><label>{rtl?"إدارة البيانات":"Data management"}</label><button className="danger" onClick={()=>{if(window.confirm(rtl?"حذف جميع المشاريع من هذا المتصفح؟":"Delete all projects from this browser?"))setProjects([])}}>⌫ {rtl?"حذف المشاريع المحلية":"Clear local projects"}</button></div></section>}
      <footer>{t.footer} · NOVA VIDEO AI</footer>
    </main>
  </div>;
}

function ProjectGrid({projects,open,remove,t}){
  if(!projects.length)return null;
  return <div className="project-grid">{projects.map(p=><article className="project-card" key={p.id}><div className="project-art">✦</div><div className="project-info"><span className="status">{t.draft}</span><h3>{p.title}</h3><p>{t[p.category]||p.category||"NOVA"} · {p.duration||30}s</p><div className="project-actions"><button onClick={()=>open(p)}>{t.open} ↗</button><button className="delete" aria-label={t.remove} onClick={()=>remove(p.id)}>×</button></div></div></article>)}</div>;
}
