import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Bookmark, ChevronDown, ChevronUp, Download, Eye, EyeOff, Languages, Maximize, Menu, Minus, Plus, Volume2, VolumeX, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { chapters, pages, strings, topicPageIndex } from '@/data/book';
import { useBook } from '@/lib/store';
import { certificateStatus, MAX_STARS } from '@/lib/learning';
import { PageView } from './pages';
import { PWAInstallButton } from './PWAInstallButton';
export function Reader() {
 const lang=useBook(s=>s.lang);const setLang=useBook(s=>s.setLang);
 const scores=useBook(s=>s.scores);const en=lang==='en';
 const [current,setCurrent]=useState(0);
 const [drawer,setDrawer]=useState(false);
 const [tools,setTools]=useState(true);
 const [jumpBar,setJumpBar]=useState(true);
 const [font,setFont]=useState(1);
 const [zoom,setZoom]=useState(1);
 const [speaking,setSpeaking]=useState(false);
 const [notice,setNotice]=useState('');
 const shell=useRef<HTMLDivElement>(null);
 const jump=(n:number)=>{document.getElementById(`book-page-${n}`)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});setDrawer(false);};
 useEffect(()=>{
   const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)setCurrent(Number((entry.target as HTMLElement).dataset['page']));});},{rootMargin:'-15% 0px -65% 0px',threshold:0});
   document.querySelectorAll('.book-sheet').forEach(el=>observer.observe(el));return()=>observer.disconnect();
 },[]);
 useEffect(()=>{return()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();};},[]);
 useEffect(()=>{const listener=(e:KeyboardEvent)=>{if(e.key==='Escape')setDrawer(false);};window.addEventListener('keydown',listener);return()=>window.removeEventListener('keydown',listener);},[]);
 const read=()=>{
  if(!('speechSynthesis' in window)){setNotice(en?'Read aloud is not available in this browser.':'اس براؤزر میں آواز سے پڑھنا دستیاب نہیں۔');return;}
  window.speechSynthesis.cancel();if(speaking){setSpeaking(false);return;}
  const el=document.getElementById(`book-page-${current}`);if(!el)return;
  const utterance=new SpeechSynthesisUtterance(el.innerText);utterance.lang=en?'en-GB':'ur-PK';utterance.rate=0.85;utterance.onend=()=>setSpeaking(false);utterance.onerror=()=>setSpeaking(false);setSpeaking(true);window.speechSynthesis.speak(utterance);
 };
 const toggleLanguage=()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();setSpeaking(false);setLang(en?'ur':'en');};
 const full=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await shell.current?.requestFullscreen();}catch{setNotice(en?'Full screen is unavailable in this browser.':'اس براؤزر میں پوری اسکرین دستیاب نہیں۔');}};
 const cert=pages.findIndex(p=>p.kind==='certificate');
 return <div ref={shell} className="reader-shell">
  <header className="reader-header no-print">
   {tools?<><div className="reader-topline"><Button variant="outline" onClick={()=>setDrawer(true)}><Menu/>{en?'Contents':'فہرست'}</Button><div className="reader-brand"><img src="/app-icon.png" alt="Ikhlaqiat-o-Ibadat" className="h-9 w-9 shrink-0 object-contain"/><span>{strings.title[lang]}</span><small>Learn Quran Academy</small></div><div className="reader-position"><Bookmark size={15}/><strong>{current+1}</strong><span>/ {pages.length}</span><span className="scroll-label">PDF Scroll</span></div></div>
   <div className="reader-controls"><div className="control-cluster"><Button variant="ghost" size="icon" title="Decrease text size" aria-label="Decrease text size" disabled={font===0} onClick={()=>setFont(n=>Math.max(0,n-1))}><Minus/></Button><span>{[90,100,115][font]}% <span className="text-symbol">T</span></span><Button variant="ghost" size="icon" title="Increase text size" aria-label="Increase text size" disabled={font===2} onClick={()=>setFont(n=>Math.min(2,n+1))}><Plus/></Button></div><div className="control-cluster"><Button variant="ghost" size="icon" aria-label="Zoom out" title="Zoom out" disabled={zoom===0} onClick={()=>setZoom(n=>Math.max(0,n-1))}><Minus/></Button><span>{[85,100,115][zoom]}%</span><Button variant="ghost" size="icon" aria-label="Zoom in" title="Zoom in" disabled={zoom===2} onClick={()=>setZoom(n=>Math.min(2,n+1))}><Plus/></Button></div><Button variant="outline" size="icon" title={en?'Read aloud':'آواز سے پڑھیں'} aria-label={en?'Read aloud':'آواز سے پڑھیں'} aria-pressed={speaking} onClick={read}>{speaking?<VolumeX/>:<Volume2/>}</Button><Button variant="outline" onClick={()=>window.print()}><Download/>{en?'PDF / Print':'پی ڈی ایف / پرنٹ'}</Button><PWAInstallButton lang={lang}/><Button variant="secondary" onClick={toggleLanguage}><Languages/>{en?'اردو':'English'}</Button><Button variant="outline" size="icon" title={en?'Full screen':'پوری اسکرین'} aria-label={en?'Full screen':'پوری اسکرین'} onClick={full}><Maximize/></Button><Button variant="secondary" onClick={()=>setTools(false)}><EyeOff/>{en?'Hide bar':'بار چھپائیں'}</Button><span className="header-stars">★ {certificateStatus(scores,0).earned}/{MAX_STARS}</span></div></>:<div className="collapsed-bar"><Button variant="ghost" size="sm" onClick={()=>setTools(true)}><Eye/>{en?'Show reader bar':'اوپر کی بار دکھائیں'}</Button><span>{strings.title[lang]}</span></div>}
   {jumpBar?<div className="jump-bar"><span><Bookmark size={16}/>{en?'Jump to:':'جائیں:'}</span><nav aria-label="Jump to book section"><Button variant="outline" size="sm" onClick={()=>jump(0)}>{en?'Front cover':'سرورق'}</Button><Button variant="outline" size="sm" onClick={()=>jump(1)}>{en?'Contents':'فہرست'}</Button>{chapters.map(ch=><Button key={ch.id} variant="outline" size="sm" onClick={()=>jump(topicPageIndex(ch.topics[0]?.id??''))}>{ch.title[lang]}</Button>)}<Button variant="outline" size="sm" onClick={()=>jump(cert)}>{en?'Certificate':'سند'}</Button></nav><Button variant="ghost" size="icon" aria-label={en?'Hide jump bar':'جمپ بار چھپائیں'} title={en?'Hide jump bar':'جمپ بار چھپائیں'} onClick={()=>setJumpBar(false)}><ChevronUp/></Button></div>:<div className="jump-collapsed"><Button variant="ghost" size="sm" onClick={()=>setJumpBar(true)}><Bookmark/>{en?'Jump bar':'جمپ بار'}<ChevronDown/></Button></div>}
  </header>
  {notice?<p className="reader-notice no-print" role="status">{notice}<Button variant="ghost" size="icon" onClick={()=>setNotice('')} aria-label="Dismiss notice"><X/></Button></p>:null}
  <main className={`book-stream book-zoom-${zoom} book-font-${font}`} aria-label={en?'Ikhlaqiat-o-Ibadat book':'اخلاقیات و عبادات کتاب'}>{pages.map((page,i)=><article key={i} className={`book-sheet sheet-${page.kind}`} id={`book-page-${i}`} data-page={i} aria-label={`${en?'Book page':'کتاب کا صفحہ'} ${i+1}`}><PageView page={page} index={i} lang={lang} onJump={jump}/></article>)}</main>
  <Button className="back-to-top no-print" variant="secondary" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} title={en?'Back to top':'اوپر جائیں'}><ArrowUp/>{en?'Top':'اوپر'}</Button>
  {drawer?<div className="contents-overlay no-print" role="dialog" aria-modal="true" aria-label={en?'Book contents':'کتاب کی فہرست'}><div className="contents-backdrop" onClick={()=>setDrawer(false)}/><aside className="contents-drawer"><div className="drawer-heading"><h2>{strings.toc[lang]}</h2><Button variant="ghost" size="icon" aria-label="Close contents" onClick={()=>setDrawer(false)} autoFocus><X/></Button></div><nav><Button variant="ghost" onClick={()=>jump(0)}>{en?'Front cover':'سرورق'}</Button>{chapters.map(ch=><section key={ch.id}><h3>{ch.title[lang]}</h3>{ch.topics.map(t=><Button variant="ghost" key={t.id} onClick={()=>jump(topicPageIndex(t.id))}>{t.title[lang]}</Button>)}<Button variant="secondary" onClick={()=>jump(pages.findIndex(p=>p.kind==='exercise'&&p.chapter===ch.id))}>{en?'Chapter exercise':'باب کی مشق'}</Button></section>)}<Button variant="outline" onClick={()=>jump(cert)}>{en?'Certificate':'سند'}</Button></nav></aside></div>:null}
 </div>;
}
