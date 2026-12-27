import { useRef, useState, type PointerEvent } from 'react';
import { Eraser, Sparkles, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { arabicNumbers, numberGroups } from '@/data/numbers';
import type { Lang } from '@/lib/store';
export function NumberPractice({ lang }: { lang: Lang }) {
  const [group,setGroup] = useState('all');
  const [selected,setSelected] = useState(1);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const number = arabicNumbers.find(n => n.value === selected) ?? arabicNumbers[1];
  if (!number) return null;
  const clear = () => { const el = canvas.current; el?.getContext('2d')?.clearRect(0,0,el.width,el.height); };
  const point = (event: PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: (event.clientX-rect.left)*800/rect.width, y: (event.clientY-rect.top)*400/rect.height };
  };
  const start = (e: PointerEvent<HTMLCanvasElement>) => {
    const context = e.currentTarget.getContext('2d'); if (!context) return;
    drawing.current = true; e.currentTarget.setPointerCapture(e.pointerId);
    const p = point(e); context.beginPath(); context.moveTo(p.x,p.y);
    context.strokeStyle = getComputedStyle(e.currentTarget).getPropertyValue('--primary').trim();
    context.lineWidth = 7; context.lineCap = 'round'; context.lineJoin = 'round';
    context.lineTo(p.x+0.1,p.y+0.1);context.stroke();
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => { if (!drawing.current) return; const p=point(e);const ctx=e.currentTarget.getContext('2d');ctx?.lineTo(p.x,p.y);ctx?.stroke(); };
  const choose = (value: number) => { setSelected(value); clear(); };
  const speak = () => { if (!('speechSynthesis' in window)) return; const text=new SpeechSynthesisUtterance(number.english);text.lang='en-US';window.speechSynthesis.speak(text); };
  return <div className="number-practice">
    <div className="category-row"><span><Sparkles size={17}/>{lang==='en'?'Category':'قسم'}</span><div>{numberGroups.map(g=><Button key={g.id} variant={group===g.id?'default':'outline'} size="sm" onClick={()=>setGroup(g.id)} aria-pressed={group===g.id}>{g.label[lang]}</Button>)}</div></div>
    <div className="number-grid" dir="ltr">{arabicNumbers.filter(n=>group==='all'||n.group===group).map(n=><Button className="number-tile" key={n.value} variant={selected===n.value?'default':'outline'} onClick={()=>choose(n.value)} aria-label={`Practise ${n.english}`} aria-pressed={selected===n.value}><span className="arabic">{n.ar}</span><span>{n.value}</span></Button>)}</div>
    <div className="practice-spread">
      <div className="number-detail"><span className="section-label">{lang==='en'?'Arabic number':'عربی عدد'}</span><div className="large-number arabic" dir="ltr">{number.ar}</div><p className="arabic arabic-word" dir="rtl">{number.arabicWord}</p><dl><div><dt>English / Name</dt><dd>{number.value} · {number.english}</dd></div><div><dt>{lang==='en'?'Arabic name':'عربی نام'}</dt><dd>{number.translit}</dd></div><div><dt>{lang==='en'?'Urdu meaning':'اردو معنی'}</dt><dd className="urdu" dir="rtl">{number.urdu}</dd></div></dl><p>{number.note[lang]}</p><Button variant="ghost" onClick={speak} title="Listen to English number"><Volume2/>{number.english}</Button></div>
      <div className="slate-tool"><div className="slate-heading"><h3><Sparkles size={18}/>{lang==='en'?'Trace & practise':'لکھنے کی مشق'}</h3><Button variant="outline" size="sm" onClick={clear}><Eraser/>{lang==='en'?'Clear slate':'صاف کریں'}</Button></div><div className="tracing-slate"><span className="trace-guide arabic" aria-hidden dir="ltr">{number.ar}</span><canvas ref={canvas} width="800" height="400" aria-label={`Tracing slate for ${number.english}`} onPointerDown={start} onPointerMove={move} onPointerUp={()=>{drawing.current=false;}} onPointerCancel={()=>{drawing.current=false;}}/></div><p className="copy-line" dir="ltr">{Array.from({length:5},(_,i)=><span key={i} className="arabic">{number.ar}</span>)}</p></div>
    </div>
  </div>;
}
