import { useState } from 'react';
import { Check, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { exams } from '@/data/exams';
import type { Lang } from '@/lib/store';
import { QuizView } from './Quiz';
export function Exercise({ chapter, part, lang }: { chapter:string; part:'mcq'|'short'; lang:Lang }) {
 const exam=exams.find(e=>e.chapter===chapter);
 const [answers,setAnswers]=useState<Record<number,string>>({});
 const [show,setShow]=useState(false);
 if(!exam)return null;
 if(part==='mcq')return <QuizView lang={lang} quiz={{id:exam.id,title:exam.title,questions:exam.mcqs}}/>;
 return <div className="short-questions">
  <ol>{exam.short.map((q,i)=><li key={i}><label htmlFor={`${exam.id}-short-${i}`} className="question-title"><span>{String(i+1).padStart(2,'0')}</span>{q.q[lang]}</label><textarea id={`${exam.id}-short-${i}`} className="written-answer" value={answers[i]??''} onChange={e=>setAnswers(a=>({...a,[i]:e.target.value}))} rows={3}/>{show?<div className="model-answer"><Check size={16}/><span>{q.a[lang]}</span></div>:null}</li>)}</ol>
  <div className="exercise-actions no-print"><Button variant="outline" onClick={()=>setShow(!show)}><Eye/>{show?(lang==='en'?'Hide model answers':'نمونے چھپائیں'):(lang==='en'?'Review model answers':'نمونہ جوابات دیکھیں')}</Button><span>{lang==='en'?'Written work · Teacher review':'تحریری کام · استاد کا جائزہ'}</span></div>
 </div>;
}
