import React, { useState } from "react";
import "./AssistantStudio.css";

function understand(text,rtl){
  const s=text.toLowerCase();
  const isPdf=/pdf|ملف|مستند|بحث|تقرير|كتاب|سيرة ذاتية/.test(s);
  const isDesign=/صمم|اعملي|اعمل|اصنع|انشئ|إنشئ|اعلان|إعلان|بوستر|صورة|تصميم|poster|design|create|make/.test(s);
  const titleMatch=text.match(/(?:عن|حول|بشأن|for|about)\s+(.+)/i);
  const subject=titleMatch?.[1]?.trim()||text.replace(/^(من فضلك|لو سمحت|ممكن|عايزه|عايز|اريد|أريد|اعملي|اعمل|صمم|انشئي|أنشئي|create|make)\s*/i,"").trim();
  const isMuseum=/متحف|museum|مصر/.test(s);
  return {kind:isPdf?"pdf":isDesign||isMuseum?"design":"plan",subject:subject||text,
    title:isMuseum?(rtl?"المتحف المصري الكبير":"The Grand Egyptian Museum"):subject.slice(0,48),
    subtitle:isMuseum?(rtl?"حكاية حضارة عظيمة في تجربة استثنائية":"A timeless civilization in an extraordinary experience"):rtl?"اكتشفي الفكرة وشاركي الحكاية":"Discover the idea. Share the story.",
    bg:/طبيعة|بحر|صيف|nature|sea|summer/.test(s)?"#183e3a":isMuseum?"#5a356e":"#101b35",
    textColor:"#ffffff"};
}

export function AssistantStudio({rtl=false,onDesign,onPdf}){
  const [prompt,setPrompt]=useState("");
  const [messages,setMessages]=useState([{role:"assistant",text:rtl?"أهلًا! أنا مساعد NOVA. اكتبي طلبك، مثل: اعملي إعلانًا عن المتحف المصري بخلفية فخمة وعنوان جذاب.":"Hi! I'm NOVA Assistant. Try: Create a premium poster for the Egyptian museum with an elegant background."}]);
  const [busy,setBusy]=useState(false);
  function send(value=prompt){
    const request=value.trim();if(!request)return;
    setMessages(old=>[...old,{role:"user",text:request}]);setPrompt("");setBusy(true);
    const result=understand(request,rtl);
    const answer=result.kind==="design"
      ?(rtl?"فهمت طلبك! جهزت مسودة تصميم بعنوان «"+result.title+"». يمكنك تعديل العنوان والوصف والخلفية وإضافة صورتك في الاستوديو.":"I understood! I've prepared an editable design draft: "+result.title+". You can customize the text, background and upload an image.")
      :result.kind==="pdf"
      ?(rtl?"يبدو أنك تريد مستندًا. افتحي استوديو PDF واكتبي المحتوى ثم احفظيه.":"You need a document. Open PDF Studio to write and export it.")
      :(rtl?"أقدر أساعدك في تصميم صورة أو إعداد مستند أو تخطيط فيديو. جربي وصفًا أكثر تحديدًا.":"I can help design an image, prepare a document, or plan a video. Try a more specific request.");
    setMessages(old=>[...old,{role:"assistant",text:answer}]);setBusy(false);
    if(result.kind==="design")onDesign(result);
    if(result.kind==="pdf")onPdf(result);
  }
  return <div className="assistant-shell"><div className="assistant-top"><div className="assistant-orb">✦</div><div><b>NOVA AI</b><small>{rtl?"مساعدك الإبداعي":"Creative copilot"} · {rtl?"نسخة تجريبية":"Prototype"}</small></div><span className="assistant-status">{rtl?"متصل":"READY"}</span></div>
    <div className="assistant-messages">{messages.map((m,i)=><div className={"assistant-message "+m.role} key={i}><span>{m.role==="assistant"?"✦":"YOU"}</span><p>{m.text}</p></div>)}{busy&&<div className="assistant-message assistant"><span>✦</span><p>{rtl?"جاري فهم طلبك...":"Understanding your request..."}</p></div>}</div>
    <div className="assistant-suggestions"><small>{rtl?"جربي أحد هذه الطلبات":"TRY A PROMPT"}</small><div>{[rtl?"اعملي إعلانًا عن المتحف المصري بخلفية فخمة":"Create a premium Egyptian museum poster",rtl?"صممي بوستر عن حماية البيئة":"Design a poster about protecting the environment",rtl?"جهزي مستند PDF عن الذكاء الاصطناعي":"Prepare a PDF about artificial intelligence"].map((x,i)=><button key={i} onClick={()=>send(x)}>{x} ↗</button>)}</div></div>
    <form className="assistant-input" onSubmit={e=>{e.preventDefault();send()}}><textarea rows="2" value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder={rtl?"اكتبي الأمر الذي تريدين من NOVA تنفيذه...":"Tell NOVA what you want to create..."}/><button className="primary" type="submit" disabled={!prompt.trim()||busy}>➤</button></form>
    <p className="assistant-disclaimer">{rtl?"تنبيه: هذه نسخة أولية تفهم مجموعة من الأوامر محليًا، وليست متصلة بعد بنموذج ذكاء اصطناعي سحابي.":"Prototype: this version recognizes a starter set of commands locally; a live cloud AI model is not connected yet."}</p>
  </div>;
}
