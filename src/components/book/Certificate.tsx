import { useEffect, useRef, useState } from 'react';
import { Award, Download, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBook, type Lang } from '@/lib/store';
import { certificateStatus, DEFAULT_REQUIRED_STARS, MAX_STARS } from '@/lib/learning';
import { downloadCertificateImage } from '@/lib/certificate-download';
import { playCelebration } from '@/lib/sound';

const CONFETTI_PIECES = [
 { left: '8%', delay: '0s', dur: '2.2s', char: '★', color: 'gold' },
 { left: '16%', delay: '0.15s', dur: '2.5s', char: '✦', color: 'mint' },
 { left: '25%', delay: '0.05s', dur: '2.3s', char: '●', color: 'sky' },
 { left: '34%', delay: '0.28s', dur: '2.6s', char: '★', color: 'gold' },
 { left: '43%', delay: '0.12s', dur: '2.1s', char: '✧', color: 'primary' },
 { left: '52%', delay: '0.22s', dur: '2.4s', char: '★', color: 'gold' },
 { left: '61%', delay: '0.08s', dur: '2.5s', char: '◆', color: 'mint' },
 { left: '70%', delay: '0.3s', dur: '2.2s', char: '✦', color: 'sky' },
 { left: '79%', delay: '0.18s', dur: '2.6s', char: '★', color: 'gold' },
 { left: '88%', delay: '0.1s', dur: '2.3s', char: '✧', color: 'primary' },
 { left: '12%', delay: '0.4s', dur: '2.4s', char: '◆', color: 'gold' },
 { left: '47%', delay: '0.35s', dur: '2.5s', char: '★', color: 'mint' },
 { left: '66%', delay: '0.42s', dur: '2.1s', char: '✦', color: 'gold' },
 { left: '83%', delay: '0.38s', dur: '2.4s', char: '●', color: 'sky' },
];

export function Certificate({lang}:{lang:Lang}) {
 const scores=useBook(s=>s.scores);
 const [name,setName]=useState('');
 const [selectedStars,setSelectedStars]=useState(DEFAULT_REQUIRED_STARS);
 const [celebrateCount,setCelebrateCount]=useState(0);
 const [celebrating,setCelebrating]=useState(false);
 const [downloading,setDownloading]=useState(false);
 const [feedback,setFeedback]=useState('');
 const timerRef=useRef<number|null>(null);
 const status=certificateStatus(scores,selectedStars);
 const en=lang==='en';

 useEffect(()=>{return()=>{if(timerRef.current)window.clearTimeout(timerRef.current);};},[]);

 const celebrate=()=>{
  playCelebration();
  setCelebrateCount(c=>c+1);
  setCelebrating(true);
  setFeedback(
   status.eligible
    ?(en?`MashaAllah, ${name.trim()||'Champion'}! You earned ${selectedStars}/${MAX_STARS} stars across all five chapters!`:`ماشاء اللہ ${name.trim()||'شاباش'}! پانچوں ابواب کے ساتھ ${selectedStars}/${MAX_STARS} ستارے حاصل کیے!`)
    :(en?`MashaAllah! Great effort (${selectedStars}/${MAX_STARS} stars selected) — keep going!`:`ماشاء اللہ! زبردست کوشش (${selectedStars}/${MAX_STARS} ستارے منتخب) — آگے بڑھتے رہو!`)
  );
  if(timerRef.current)window.clearTimeout(timerRef.current);
  timerRef.current=window.setTimeout(()=>setCelebrating(false),3200);
 };

 const download=async()=>{
  if(downloading)return;
  setDownloading(true);
  try{
   await downloadCertificateImage({
    lang,
    name:name.trim(),
    stars:selectedStars,
    maxStars:MAX_STARS,
    eligible:status.eligible,
   });
   setFeedback(en?'Certificate downloaded as PNG image!':'سند تصویر (PNG) کی صورت میں ڈاؤن لوڈ ہو گئی!');
  }catch{
   setFeedback(en?'Could not download right now. Please try again.':'اس وقت ڈاؤن لوڈ نہیں ہو سکا۔ براہ کرم دوبارہ کوشش کریں۔');
  }finally{
   setDownloading(false);
  }
 };

 return <div className="certificate-section">
  <div className="certificate-settings no-print"><label>{en?'Student name':'طالب علم کا نام'}<input value={name} onChange={e=>setName(e.target.value)} maxLength={70} placeholder={en?'Talib-e-Ilm':'طالب علم'}/></label><label>{en?'Stars to award':'سند کے ستارے'}<select value={selectedStars} onChange={e=>setSelectedStars(Number(e.target.value))}>{Array.from({length:MAX_STARS+1},(_,n)=><option key={n} value={n}>{n} / {MAX_STARS}</option>)}</select></label><span><Star size={16}/>{status.earned}/{MAX_STARS} {en?'quiz earned':'مشقوں میں'}</span></div>
  <div className={`certificate-paper ${celebrating?'celebrating':''}`}>
   <Award className="certificate-award" size={38}/>
   <p className="arabic" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
   <p className="certificate-academy">International Learn Quran Academy</p>
   <h3>{en?'Certificate of Islamic Ethics & Worship':'اخلاق و عبادات کی سند'}</h3>
   <p>{status.eligible?(en?'Awarded with pride to':'فخر کے ساتھ پیش کی جاتی ہے'):(en?'Achievement certificate preview':'سند کا پیش نظارہ')}</p>
   <p className={`certificate-name ${en?'':'urdu'}`}>{name.trim()||(en?'Talib-e-Ilm':'طالب علم')}</p>
   <p>{status.eligible?(en?'For completing all five chapter assessments in Ikhlaqiat-o-Ibadat.':'اخلاقیات و عبادات کے پانچوں ابواب کی مشقیں مکمل کرنے پر۔'):(en?'For learning, reflection and practice in Ikhlaqiat-o-Ibadat.':'اخلاقیات و عبادات میں علم، غور و فکر اور مشق کے لیے۔')}</p>
   <div className="certificate-star-row" aria-label={`${selectedStars} out of ${MAX_STARS} stars`}>{Array.from({length:MAX_STARS},(_,i)=><Star key={i} size={20} className={i<selectedStars?'cert-star-filled':'cert-star-empty'}/>)}</div>
   <div className="certificate-stars"><Star size={20}/>{en?'Earned stars':'حاصل کردہ ستارے'}: {selectedStars} / {MAX_STARS}<Star size={20}/></div>
   <div className="certificate-signatures"><div><span className="urdu">شعبۂ تعلیم و تربیت</span><small>{en?'Academy Director':'اکیڈمی ڈائریکٹر'}</small></div><div><span>ILQA · {en?'Learning Achievement':'تعلیمی کامیابی'}</span><small>{status.eligible?(en?'Chapter assessments completed':'ابواب کی مشقیں مکمل'):(en?'In progress':'جاری ہے')}</small></div></div>
   {celebrating?<div key={celebrateCount} className="celebration-confetti" aria-hidden>{CONFETTI_PIECES.map((p,i)=><span key={i} className={`confetti-piece confetti-${p.color}`} style={{left:p.left,animationDelay:p.delay,animationDuration:p.dur}}>{p.char}</span>)}</div>:null}
  </div>
  {feedback?<p className="certificate-feedback no-print" role="status">{feedback}</p>:null}
  <p className="certificate-status no-print" role="status">{!status.completed?(en?'Complete and check all five chapter MCQ exercises to unlock your official completed certificate.':'سرکاری مکمل سند حاصل کرنے کے لیے پانچوں ابواب کی سوالات والی مشق مکمل کر کے جانچیں۔'):!status.eligible?(en?`Quiz score (${status.earned}/${MAX_STARS}) is below selected ${selectedStars} stars. Retry an exercise to improve your score.`:`مشق کا اسکور (${status.earned}/${MAX_STARS}) منتخب ${selectedStars} ستاروں سے کم ہے۔ بہتر اسکور کے لیے مشق دوبارہ کریں۔`):!name.trim()?(en?'Enter your name to personalize and download your certificate image.':'سند کی تصویر پر اپنا نام لکھیں اور ڈاؤن لوڈ کریں۔'):(en?'Your certificate image is ready. Well done!':'آپ کی سند کی تصویر تیار ہے۔ شاباش!')}</p>
  <div className="certificate-actions no-print"><Button onClick={celebrate}><Sparkles/>{en?'Celebrate achievement':'کامیابی کی خوشی'}</Button><Button variant="outline" disabled={downloading} onClick={download}><Download/>{downloading?(en?'Preparing image…':'تصویر بن رہی ہے…'):(en?'Download certificate':'سند ڈاؤن لوڈ کریں')}</Button></div>
 </div>;
}
