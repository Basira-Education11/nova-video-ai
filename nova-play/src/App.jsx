import React, { useMemo, useState } from "react";

const content = [
  { id:1, type:"movie", title:"Beyond the Blue", ar:"ما وراء الزرقة", genre:"Sci-Fi • Adventure", year:"2026", duration:"18 min", rating:"PG", color:"poster-blue", icon:"✦", desc:"A young explorer discovers a signal that could change how humanity sees the ocean.", featured:true },
  { id:2, type:"series", title:"The Last Signal", ar:"الإشارة الأخيرة", genre:"Mystery • Series", year:"2026", duration:"8 episodes", rating:"13+", color:"poster-violet", icon:"◈", desc:"A mysterious broadcast connects strangers across different cities." },
  { id:3, type:"animation", title:"Cloud Keepers", ar:"حراس الغيوم", genre:"Animation • Fantasy", year:"2026", duration:"12 min", rating:"PG", color:"poster-peach", icon:"☁", desc:"Two friends discover a floating world hidden above the clouds." },
  { id:4, type:"learn", title:"AI Made Simple", ar:"الذكاء الاصطناعي ببساطة", genre:"Technology • Beginner", year:"Course", duration:"6 lessons", rating:"Learn", color:"poster-green", icon:"⌘", desc:"A friendly introduction to artificial intelligence, its uses and responsible choices." },
  { id:5, type:"movie", title:"A Small Planet", ar:"كوكب صغير", genre:"Documentary • Nature", year:"2026", duration:"22 min", rating:"PG", color:"poster-green", icon:"◎", desc:"A visual journey through the tiny ecosystems that keep our planet alive." },
  { id:6, type:"series", title:"Code: Tomorrow", ar:"شفرة الغد", genre:"Technology • Series", year:"2026", duration:"5 episodes", rating:"13+", color:"poster-cyan", icon:"⌘", desc:"A student team builds creative solutions to everyday problems." },
  { id:7, type:"learn", title:"English in Minutes", ar:"الإنجليزية في دقائق", genre:"Languages • Beginner", year:"Course", duration:"10 lessons", rating:"Learn", color:"poster-gold", icon:"A+", desc:"Short practical lessons for vocabulary, listening and everyday conversations." },
  { id:8, type:"animation", title:"Little Orbit", ar:"المدار الصغير", genre:"Animation • Family", year:"2026", duration:"9 min", rating:"PG", color:"poster-pink", icon:"✧", desc:"A tiny robot learns that teamwork can make the biggest difference." }
];

const shorts = [
  { id:11, title:"60 seconds of space", ar:"الفضاء في 60 ثانية", color:"short-space", tag:"SCIENCE", icon:"🪐" },
  { id:12, title:"One useful English phrase", ar:"عبارة إنجليزية مفيدة", color:"short-language", tag:"LEARN", icon:"Aa" },
  { id:13, title:"How animation works", ar:"كيف تعمل الرسوم المتحركة؟", color:"short-art", tag:"CREATIVE", icon:"✦" },
  { id:14, title:"A tiny history fact", ar:"معلومة تاريخية سريعة", color:"short-history", tag:"DISCOVER", icon:"⌛" }
];

const labels = {
  en:{home:"Home",movies:"Movies",series:"Series",animation:"Animation",learn:"Learn",shorts:"Shorts",search:"Search titles, topics, courses...",featured:"FEATURED PREMIERE",watch:"Explore title",continue:"Continue exploring",trending:"Trending now",learnTitle:"Learn something new",shortTitle:"NOVA Shorts",viewAll:"View all",all:"All",empty:"No results found. Try another search.",soon:"Preview coming soon",soonText:"This is a catalogue preview. Videos will appear here after the creator uploads licensed or original content.",close:"Close",language:"العربية",tagline:"Watch. Learn. Discover.",hero:"Stories that move you. Skills that move you forward.",heroText:"Discover original films, series, animation and bite-sized lessons — all in one place.",welcome:"Your next favourite story starts here."},
  ar:{home:"الرئيسية",movies:"أفلام",series:"مسلسلات",animation:"أنيميشن",learn:"تعليم",shorts:"فيديوهات قصيرة",search:"ابحث عن فيلم أو موضوع أو دورة...",featured:"العرض المميز",watch:"استكشف العمل",continue:"اكتشف المزيد",trending:"الأكثر رواجاً",learnTitle:"اتعلم حاجة جديدة",shortTitle:"NOVA Shorts",viewAll:"عرض الكل",all:"الكل",empty:"لا توجد نتائج. جرب كلمة بحث أخرى.",soon:"المعاينة قريباً",soonText:"هذه نسخة تجريبية من كتالوج المحتوى. ستظهر الفيديوهات بعد رفع محتوى أصلي أو مرخص.",close:"إغلاق",language:"English",tagline:"شاهد. تعلّم. اكتشف.",hero:"حكايات تلهمك. ومهارات تطورك.",heroText:"اكتشف أفلاماً ومسلسلات وأنيميشن ودروساً قصيرة في مكان واحد.",welcome:"حكايتك المفضلة التالية تبدأ هنا."}
};

function Poster({item, large=false, onClick}) {
  return <button className={`poster ${item.color} ${large?"poster-large":""}`} onClick={onClick} aria-label={item.title}>
    <span className="poster-glow" />
    <span className="poster-icon">{item.icon}</span>
    <span className="poster-copy"><small>{item.type.toUpperCase()}</small><strong>{item.title}</strong><em>{item.ar}</em></span>
    <span className="poster-year">{item.year}</span>
  </button>;
}

function App() {
  const [lang,setLang] = useState("en");
  const [active,setActive] = useState("home");
  const [query,setQuery] = useState("");
  const [selected,setSelected] = useState(null);
  const [saved,setSaved] = useState([]);
  const [mobileMenu,setMobileMenu] = useState(false);
  const t = labels[lang];
  const rtl = lang === "ar";

  const visible = useMemo(() => content.filter(item => {
    const sectionMatch = active === "home" || active === "shorts" || item.type === active;
    const q = query.trim().toLowerCase();
    const searchMatch = !q || [item.title,item.ar,item.genre,item.desc].some(v => v.toLowerCase().includes(q));
    return sectionMatch && searchMatch;
  }),[active,query]);

  const nav = [
    ["home",t.home,"⌂"],["movie",t.movies,"▣"],["series",t.series,"▤"],["animation",t.animation,"✧"],["learn",t.learn,"▱"],["shorts",t.shorts,"▷"]
  ];

  const toggleSave = id => setSaved(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev,id]);

  return <div className={`app ${rtl?"rtl":""}`} dir={rtl?"rtl":"ltr"}>
    <header className="topbar">
      <button className="brand" onClick={()=>{setActive("home");setQuery("");}}><span className="brand-mark">N</span><span>NOVA <b>PLAY</b></span></button>
      <nav className={mobileMenu?"nav nav-open":"nav"}>
        {nav.map(([id,label,ico])=><button key={id} className={active===id?"nav-link active":"nav-link"} onClick={()=>{setActive(id);setMobileMenu(false);}}><span>{ico}</span>{label}</button>)}
      </nav>
      <div className="top-actions">
        <label className="search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label>
        <button className="lang-btn" onClick={()=>setLang(lang==="en"?"ar":"en")}>{t.language}</button>
        <button className="avatar" aria-label="Profile">N</button>
        <button className="menu-btn" onClick={()=>setMobileMenu(!mobileMenu)}>☰</button>
      </div>
    </header>

    <main>
      {active==="home" && !query && <section className="hero">
        <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-monogram">N<span>✦</span></div><div className="hero-spark spark-one"/><div className="hero-spark spark-two"/></div>
        <div className="hero-content">
          <span className="eyebrow"><i/> {t.featured}</span>
          <p className="hero-kicker">NOVA ORIGINALS · 2026</p>
          <h1>{t.hero}</h1>
          <p className="hero-desc">{t.heroText}</p>
          <div className="hero-buttons"><button className="primary-btn" onClick={()=>setSelected(content[0])}>▷ {t.watch}</button><button className="ghost-btn" onClick={()=>setActive("learn")}>＋ {t.learn}</button></div>
          <div className="hero-meta"><span>✦ Original & curated</span><span>•</span><span>Movies · Learning · Shorts</span></div>
        </div>
        <div className="hero-bottom"><span>01 / 04</span><div className="hero-progress"><i/></div><span>NOVA PLAY</span></div>
      </section>}

      <section className="content-section">
        <div className="section-heading"><div><p className="section-kicker">{active==="learn"?"GROW EVERY DAY":"PICK UP WHERE YOU LEFT OFF"}</p><h2>{query? t.continue : active==="learn"?t.learnTitle:active==="shorts"?t.shortTitle:active==="home"?t.trending:t.continue}</h2></div><span className="result-count">{visible.length} TITLES</span></div>
        {active==="shorts" && !query ? <div className="shorts-grid">{shorts.map(s=><button className={`short-card ${s.color}`} key={s.id} onClick={()=>setSelected({title:s.title,ar:s.ar,genre:s.tag,duration:"Short video",rating:"All ages",desc:"A short-form video preview. The published video will appear here once uploaded.",color:s.color,icon:s.icon,type:"short"})}><span className="short-tag">{s.tag}</span><span className="short-icon">{s.icon}</span><strong>{rtl?s.ar:s.title}</strong><small>▶ 0:60</small></button>)}</div> :
        visible.length ? <div className="catalog-grid">{visible.map(item=><article className="catalog-card" key={item.id}><div className="poster-wrap"><Poster item={item} onClick={()=>setSelected(item)}/><button className={saved.includes(item.id)?"save-btn saved":"save-btn"} onClick={()=>toggleSave(item.id)} aria-label="Save to list">{saved.includes(item.id)?"♥":"♡"}</button></div><div className="card-info"><div><h3>{rtl?item.ar:item.title}</h3><p>{item.genre} <span>·</span> {item.duration}</p></div><button className="more-btn" onClick={()=>setSelected(item)}>•••</button></div></article>)}</div> : <div className="empty-state"><span>⌕</span><h3>{t.empty}</h3></div>}
      </section>

      {active==="home" && !query && <section className="content-section shorts-section">
        <div className="section-heading"><div><p className="section-kicker">QUICK IDEAS. BIG DISCOVERIES.</p><h2>{t.shortTitle}</h2></div><button className="text-link" onClick={()=>setActive("shorts")}>{t.viewAll} ↗</button></div>
        <div className="shorts-row">{shorts.slice(0,3).map(s=><button className={`short-tile ${s.color}`} key={s.id} onClick={()=>setActive("shorts")}><span>{s.icon}</span><b>{rtl?s.ar:s.title}</b><small>{s.tag} · SHORT</small></button>)}</div>
      </section>}

      {active==="home" && !query && <section className="learn-banner"><div className="learn-symbol">✳</div><div><span className="section-kicker">NOVA LEARN</span><h2>{t.welcome}</h2><p>Explore technology, languages, science and creative skills through short, clear lessons.</p></div><button className="primary-btn" onClick={()=>setActive("learn")}>{t.learn} ↗</button></section>}
    </main>

    <footer><span className="footer-brand">NOVA <b>PLAY</b></span><span>{t.tagline}</span><span>© 2026 NOVA PLAY · Original and licensed content only</span></footer>

    {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="detail-modal" onClick={e=>e.stopPropagation()}>
      <button className="modal-close" onClick={()=>setSelected(null)}>×</button>
      <div className={`modal-art ${selected.color||"poster-blue"}`}><span>{selected.icon||"✦"}</span><small>NOVA PLAY PREVIEW</small></div>
      <div className="modal-copy"><span className="eyebrow"><i/> {selected.genre}</span><h2>{rtl?(selected.ar||selected.title):selected.title}</h2><p>{selected.desc}</p><div className="modal-meta"><span>{selected.year||"2026"}</span><span>{selected.duration}</span><span>{selected.rating}</span></div><div className="notice"><b>{t.soon}</b><span>{t.soonText}</span></div><button className="primary-btn" onClick={()=>toggleSave(selected.id||selected.title)}>{saved.includes(selected.id||selected.title)?"♥ Saved":"♡ Save to my list"}</button></div>
      <button className="close-text" onClick={()=>setSelected(null)}>{t.close}</button>
    </div></div>}
  </div>;
}

export default App;