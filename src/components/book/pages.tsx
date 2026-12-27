import type { Page } from '@/data/book';
import { chapters, images, strings, topicPageIndex } from '@/data/book';
import { Button } from '@/components/ui/button';
import type { Lang } from '@/lib/store';
import { BlockView } from './blocks';
import { QuizView } from './Quiz';
import { Exercise } from './Exercise';
import { NumberPractice } from './NumberPractice';
import { QuranSigns } from './QuranSigns';
import { Certificate } from './Certificate';
export function InteriorFrame({ children, lang, folio }: { children:React.ReactNode; lang:Lang; folio?:number }) {
 return <div className="interior-page" dir={lang==='ur'?'rtl':'ltr'} lang={lang}><div className="running-head"><span>Ikhlaqiat-o-Ibadat</span><span>Learn Quran Academy</span></div><div className={`page-content ${lang==='ur'?'urdu':''}`}>{children}</div><div className="page-folio"><span>✧</span>{folio?`${strings.page[lang]} ${folio}`:'✧'}<span>✧</span></div></div>;
}
export function FrontCover({lang}:{lang:Lang}) {
 return <div className="front-cover" dir={lang==='ur'?'rtl':'ltr'}><img src={images.cover} alt="An illuminated mosque and a book, framed by an Islamic arch"/><div className="cover-shade"/><div className="cover-content"><p className="cover-academy">International Learn Quran Academy</p><div className="cover-title"><span className="cover-edition">{lang==='en'?'A journey of faith, kindness & worship':'ایمان، اخلاق اور عبادت کا سفر'}</span><h1 className={lang==='ur'?'urdu':''}>{strings.title[lang]}</h1><span className="cover-rule"/><p>{strings.tagline[lang]}</p></div><div className="cover-bottom"><p>{lang==='en'?'For young hearts · Ages 6–14':'ننھے دلوں کے لیے · ٦ تا ١٤ سال'}</p><p>{strings.subtitle[lang]}</p></div></div></div>;
}
export function BackCover({lang}:{lang:Lang}) {
 return <div className="back-cover" dir={lang==='ur'?'rtl':'ltr'}><span className="section-label">{lang==='en'?'Keep growing':'سیکھتے رہو'}</span><h2>{lang==='en'?'A Kind Heart. A Beautiful Life.':'نرم دل، خوبصورت زندگی'}</h2><p>{lang==='en'?'Carry what you have learned beyond these pages. Remember Allah, follow the Prophet’s ﷺ example, care for people and practise one good habit every day.':'اس کتاب کے سبق زندگی میں اپناؤ۔ اللہ کو یاد کرو، نبی ﷺ کی پیروی کرو، لوگوں کا خیال رکھو اور روز ایک اچھی عادت کی مشق کرو۔'}</p><img src={images.nature} alt={lang==='en'?'A peaceful landscape':'پرسکون منظر'}/><p className="back-academy">International Learn Quran Academy</p></div>;
}
export function TocPage({lang,onJump}:{lang:Lang;onJump?:(index:number)=>void}) {
 return <InteriorFrame lang={lang}><span className="section-label">{lang==='en'?'Your learning journey':'علم کا سفر'}</span><h2 className="page-title">{strings.toc[lang]}</h2><div className="toc-sections">{chapters.map(ch=><section key={ch.id}><h3>{ch.title[lang]}</h3><ol>{ch.topics.map(t=><li key={t.id}><Button variant="ghost" className="toc-link" onClick={()=>onJump?.(topicPageIndex(t.id))}><span>{t.title[lang]}</span><span className="toc-dots"/><span>{topicPageIndex(t.id)+1}</span></Button></li>)}</ol></section>)}</div></InteriorFrame>;
}
export function PageView({page,lang,index,onJump}:{page:Page;lang:Lang;index:number;onJump?:(index:number)=>void}) {
 if(page.kind==='cover')return <FrontCover lang={lang}/>;
 if(page.kind==='back')return <BackCover lang={lang}/>;
 if(page.kind==='toc')return onJump ? <TocPage lang={lang} onJump={onJump}/> : <TocPage lang={lang}/>;
 if(page.kind==='certificate')return <InteriorFrame lang={lang} folio={index+1}><span className="section-label">{lang==='en'?'Your achievement':'آپ کی کامیابی'}</span><h2 className="page-title">{lang==='en'?'Certificate of Islamic Ethics & Worship':'اخلاق و عبادات کی سند'}</h2><Certificate lang={lang}/></InteriorFrame>;
 if(page.kind==='exercise')return <InteriorFrame lang={lang} folio={index+1}><span className="section-label">{lang==='en'?`Chapter ${page.chapter} · Exercise`:`باب ${page.chapter} · مشق`}</span><h2 className="page-title">{page.part==='mcq'?(lang==='en'?'Part A · 10 Multiple-Choice Questions':'حصہ الف · دس کثیر الانتخاب سوالات'):(lang==='en'?'Part B · 10 Written Questions':'حصہ ب · دس تحریری سوالات')}</h2><Exercise chapter={page.chapter} part={page.part} lang={lang}/></InteriorFrame>;
 if(page.kind==='quiz')return <InteriorFrame lang={lang} folio={index+1}><QuizView quiz={page.quiz} lang={lang}/></InteriorFrame>;
 return <InteriorFrame lang={lang} folio={index+1}><span className="section-label">{['5.4','5.5','5.6','5.7','5.8','5.9'].includes(page.topic)?(lang==='en'?'Namaz Stories · Inspiring Hearts':'نماز کے واقعات · ایمان افروز کہانیاں'):page.topic.startsWith('5.')?(lang==='en'?'Namaz · Complete Salah Guide':'نماز · مکمل رہنمائی'):page.topic.startsWith('4.')?(lang==='en'?'Rabi’ al-Awwal · Seerah':'ربیع الاول · سیرت'):(lang==='en'?'Learn · Reflect · Practise':'سیکھو · سمجھو · مشق کرو')}</span><h2 className="page-title">{page.title[lang]}</h2>{page.kind==='practice'?<NumberPractice lang={lang}/>:page.kind==='guide'?<QuranSigns lang={lang}/>:page.kind==='content'?page.blocks.map((b,i)=><BlockView key={i} block={b} lang={lang}/>):null}<span className="clear-both block"/></InteriorFrame>;
}
