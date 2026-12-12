import React, { useEffect, useRef, useState } from "react";
import "./CreativeTools.css";

const backgrounds = ["#101b35","#243b63","#5a356e","#183e3a","#8b5b35","#f1e7d5","#e7edf7","#ffffff"];

export function ImageStudio({rtl=false,initialDraft=null}){
  const canvasRef=useRef(null);
  const [image,setImage]=useState(null);
  const [title,setTitle]=useState(initialDraft?.title||(rtl?"اكتب عنوان التصميم هنا":"Your design title"));
  const [subtitle,setSubtitle]=useState(initialDraft?.subtitle||(rtl?"أضيفي وصفًا قصيرًا":"Add a short description"));
  const [bg,setBg]=useState(initialDraft?.bg||"#101b35");
  const [textColor,setTextColor]=useState(initialDraft?.textColor||"#ffffff");
  const [fileName,setFileName]=useState("");
  useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const ctx=canvas.getContext("2d");const w=1200,h=800;
    canvas.width=w;canvas.height=h;ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    if(image){const scale=Math.max(w/image.width,h/image.height);const iw=image.width*scale,ih=image.height*scale;ctx.drawImage(image,(w-iw)/2,(h-ih)/2,iw,ih);ctx.fillStyle="rgba(4,9,22,.38)";ctx.fillRect(0,0,w,h);}
    ctx.fillStyle=textColor;ctx.textAlign="center";ctx.direction=rtl?"rtl":"ltr";
    ctx.font="bold 68px Arial";ctx.shadowColor="rgba(0,0,0,.5)";ctx.shadowBlur=12;ctx.fillText(title.slice(0,42),w/2, h*.72, w-100);
    ctx.font="32px Arial";ctx.fillText(subtitle.slice(0,80),w/2,h*.82,w-120);ctx.shadowBlur=0;
  },[image,title,subtitle,bg,textColor,rtl]);
  function upload(e){const file=e.target.files?.[0];if(!file)return;if(!file.type.startsWith("image/"))return alert(rtl?"اختاري ملف صورة.":"Please choose an image file.");const url=URL.createObjectURL(file);const img=new Image();img.onload=()=>setImage(img);img.src=url;setFileName(file.name);}
  function download(){const a=document.createElement("a");a.download="nova-design.png";a.href=canvasRef.current.toDataURL("image/png");a.click();}
  return <div className="creative-layout"><div className="creative-controls">
    <label className="upload-control">＋ {rtl?"ارفعي صورة من جهازك":"Upload an image"}<input type="file" accept="image/*" onChange={upload}/></label>
    {fileName&&<small className="file-note">{fileName}</small>}
    <label>{rtl?"العنوان":"Title"}</label><input value={title} onChange={e=>setTitle(e.target.value)}/>
    <label>{rtl?"الوصف":"Subtitle"}</label><textarea rows="3" value={subtitle} onChange={e=>setSubtitle(e.target.value)}/>
    <label>{rtl?"لون الخلفية":"Background"}</label><div className="swatches">{backgrounds.map(c=><button key={c} aria-label={c} style={{background:c}} className={bg===c?"swatch active-swatch":"swatch"} onClick={()=>setBg(c)}/>)}</div>
    <label>{rtl?"لون النص":"Text color"}</label><input type="color" value={textColor} onChange={e=>setTextColor(e.target.value)}/>
    <button className="primary full" onClick={download}>↓ {rtl?"تحميل التصميم PNG":"Export design as PNG"}</button>
    <p className="notice">{rtl?"المعالجة تتم داخل المتصفح؛ لا يتم رفع صورك إلى خادم.":"Your image is processed in this browser and is not uploaded to a server."}</p>
  </div><div className="canvas-panel"><div className="canvas-heading">NOVA CANVAS · 1200 × 800</div><canvas ref={canvasRef}/></div></div>;
}

export function PdfStudio({rtl=false}){
  const [title,setTitle]=useState(rtl?"عنوان المستند":"Document title");
  const [body,setBody]=useState(rtl?"اكتبي محتوى المستند هنا...":"Write your document content here...");
  const [author,setAuthor]=useState("");
  function printPdf(){const w=window.open("","_blank");if(!w){alert(rtl?"اسمحي بفتح النوافذ المنبثقة ثم حاولي مرة أخرى.":"Allow pop-ups, then try again.");return;}const safe=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>'+safe(title)+'</title><style>body{font-family:Arial,sans-serif;padding:55px;line-height:1.9;color:#172033;direction:'+(rtl?'rtl':'ltr')+'}h1{color:#284b83;border-bottom:2px solid #d8e2f2;padding-bottom:18px}p{white-space:pre-wrap;font-size:16px}.author{color:#64748b;margin-top:35px}@page{size:A4;margin:18mm}</style></head><body><h1>'+safe(title)+'</h1><p>'+safe(body)+'</p><div class="author">'+safe(author)+'</div><script>window.onload=()=>window.print()<\/script></body></html>');w.document.close();}
  return <div className="pdf-editor"><div className="pdf-form"><label>{rtl?"عنوان المستند":"Document title"}</label><input value={title} onChange={e=>setTitle(e.target.value)}/><label>{rtl?"المحتوى":"Content"}</label><textarea rows="16" value={body} onChange={e=>setBody(e.target.value)}/><label>{rtl?"إعداد":"Prepared by (optional)"}</label><input value={author} onChange={e=>setAuthor(e.target.value)}/><button className="primary full" onClick={printPdf}>↓ {rtl?"طباعة / حفظ PDF":"Print / Save as PDF"}</button><p className="notice">{rtl?"اختاري Save as PDF في نافذة الطباعة. هذه المرحلة تنشئ ملفات PDF جديدة؛ تعديل ملفات PDF المرفوعة سيضاف في المرحلة التالية.":"Choose Save as PDF in the print dialog. This first version creates new PDFs; editing uploaded PDFs is planned for the next phase."}</p></div><div className="pdf-preview"><span className="eyebrow">A4 DOCUMENT PREVIEW</span><h2>{title}</h2><p>{body}</p>{author&&<small>{author}</small>}</div></div>;
}
