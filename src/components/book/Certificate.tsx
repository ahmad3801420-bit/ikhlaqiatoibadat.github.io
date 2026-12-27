import { useState } from 'react';
import { Award, Printer, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBook, type Lang } from '@/lib/store';
import { certificateStatus, DEFAULT_REQUIRED_STARS, MAX_STARS } from '@/lib/learning';
export function Certificate({lang}:{lang:Lang}) {
 const scores=useBook(s=>s.scores);
 const [name,setName]=useState('');
 const [required,setRequired]=useState(DEFAULT_REQUIRED_STARS);
 const [celebrating,setCelebrating]=useState(false);
 const status=certificateStatus(scores,required);
 const en=lang==='en';
 const print=()=>{ if(!status.eligible||!name.trim())return; document.body.classList.add('print-certificate');window.print();document.body.classList.remove('print-certificate'); };
 return <div className="certificate-section">
  <div className="certificate-settings no-print"><label>{en?'Student name':'طالب علم کا نام'}<input value={name} onChange={e=>setName(e.target.value)} maxLength={70} placeholder={en?'Talib-e-Ilm':'طالب علم'}/></label><label>{en?'Stars required':'مطلوبہ ستارے'}<select value={required} onChange={e=>setRequired(Number(e.target.value))}>{Array.from({length:MAX_STARS+1},(_,n)=><option key={n} value={n}>{n} / {MAX_STARS}</option>)}</select></label><span><Star size={16}/>{status.earned}/{MAX_STARS} {en?'earned':'حاصل کیے'}</span></div>
  <div className={`certificate-paper ${celebrating?'celebrating':''}`}>
   <Award className="certificate-award" size={38}/>
   <p className="arabic" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
   <p className="certificate-academy">International Learn Quran Academy</p>
   <h3>{en?'Certificate of Islamic Ethics & Worship':'اخلاق و عبادات کی سند'}</h3>
   <p>{status.eligible?(en?'Awarded with pride to':'فخر کے ساتھ پیش کی جاتی ہے'):(en?'Achievement certificate preview':'سند کا پیش نظارہ')}</p>
   <p className={`certificate-name ${en?'':'urdu'}`}>{name.trim()||(en?'Talib-e-Ilm':'طالب علم')}</p>
   <p>{status.eligible?(en?'For completing all four chapter assessments in Ikhlaqiat-o-Ibadat.':'اخلاقیات و عبادات کے چاروں ابواب کی مشقیں مکمل کرنے پر۔'):(en?'For learning, reflection and practice in Ikhlaqiat-o-Ibadat.':'اخلاقیات و عبادات میں علم، غور و فکر اور مشق کے لیے۔')}</p>
   <div className="certificate-stars"><Star size={20}/>{en?'Earned stars':'حاصل کردہ ستارے'}: {status.earned} / {MAX_STARS}<Star size={20}/></div>
   <div className="certificate-signatures"><div><span className="urdu">شعبۂ تعلیم و تربیت</span><small>{en?'Academy Director':'اکیڈمی ڈائریکٹر'}</small></div><div><span>ILQA · {en?'Learning Achievement':'تعلیمی کامیابی'}</span><small>{status.eligible?(en?'Chapter assessments completed':'ابواب کی مشقیں مکمل'):(en?'In progress':'جاری ہے')}</small></div></div>
   {celebrating?<div className="celebration-stars" aria-hidden>✦ ★ ✧ ★ ✦</div>:null}
  </div>
  <p className="certificate-status no-print" role="status">{!status.completed?(en?'Complete and check all four chapter MCQ exercises to earn your certificate.':'سند حاصل کرنے کے لیے چاروں ابواب کی سوالات والی مشق مکمل کر کے جانچیں۔'):!status.eligible?(en?`Earn at least ${required} stars. You currently have ${status.earned}. Retry an exercise to improve your score.`:`کم از کم ${required} ستارے درکار ہیں۔ ابھی ${status.earned} ہیں۔ بہتر اسکور کے لیے مشق دوبارہ کریں۔`):!name.trim()?(en?'Enter your name to print your certificate.':'سند پرنٹ کرنے کے لیے اپنا نام لکھیں۔'):(en?'Your certificate is ready. Well done!':'آپ کی سند تیار ہے۔ شاباش!')}</p>
  <div className="certificate-actions no-print"><Button disabled={!status.eligible} onClick={()=>{setCelebrating(true);window.setTimeout(()=>setCelebrating(false),3500);}}><Sparkles/>{en?'Celebrate achievement':'کامیابی کی خوشی'}</Button><Button variant="outline" disabled={!status.eligible||!name.trim()} onClick={print}><Printer/>{en?'Print certificate':'سند پرنٹ کریں'}</Button></div>
 </div>;
}
