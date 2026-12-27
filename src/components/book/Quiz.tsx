import { useState } from 'react';
import { Check, RotateCcw, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Quiz as QuizType, Question } from '@/data/book';
import { useBook, type Lang } from '@/lib/store';
import { starsForScore } from '@/lib/learning';
import { playCorrect, playStars } from '@/lib/sound';
export function QuizView({ quiz, lang }: { quiz: QuizType; lang: Lang }) {
 const [given,setGiven] = useState<Record<number,number|boolean|string>>({});
 const [checked,setChecked] = useState(false);
 const saveScore=useBook(s=>s.saveScore);
 const isCorrect=(q: Question,i:number)=>q.type==='fill'?String(given[i]??'').trim().toLowerCase()===q.answer[lang].toLowerCase():given[i]===q.answer;
 const correct=quiz.questions.filter((q,i)=>isCorrect(q,i)).length;
 const answered=Object.values(given).filter(v=>v!=='').length;
 const check=()=>{ if(answered!==quiz.questions.length)return; setChecked(true);saveScore(quiz.id,correct,quiz.questions.length);playCorrect();playStars(starsForScore(correct,quiz.questions.length)); };
 const update=(i:number,v:number|boolean|string)=>{setGiven(s=>({...s,[i]:v}));setChecked(false);};
 return <div className="chapter-quiz" dir={lang==='ur'?'rtl':'ltr'}>
   <ol className="mcq-list">{quiz.questions.map((q,i)=><li key={i} className={checked?(isCorrect(q,i)?'answer-correct':'answer-wrong'):''}>
    <p className="question-title"><span>{String(i+1).padStart(2,'0')}</span>{q.q[lang]}</p>
    {q.type==='mcq'?<div className="answer-options" role="radiogroup" aria-label={q.q[lang]}>{q.options.map((option,oi)=><label key={oi} className={given[i]===oi?'selected':''}><input type="radio" name={`${quiz.id}-${i}`} value={oi} checked={given[i]===oi} onChange={()=>update(i,oi)}/><span>{String.fromCharCode(65+oi)}.</span>{option[lang]}</label>)}</div>:q.type==='tf'?<div className="answer-options">{[true,false].map(v=><Button key={String(v)} variant={given[i]===v?'default':'outline'} onClick={()=>update(i,v)}>{v?'True':'False'}</Button>)}</div>:<input className="written-answer" aria-label={q.q[lang]} value={String(given[i]??'')} onChange={e=>update(i,e.target.value)}/>}
    {checked?<p className="answer-feedback">{isCorrect(q,i)?(lang==='en'?'Correct ✓':'درست ✓'):(lang==='en'?'Answer: ':'درست جواب: ')+(q.type==='mcq'?q.options[q.answer]?.[lang]:q.type==='fill'?q.answer[lang]:String(q.answer))}</p>:null}
   </li>)}</ol>
   <div className="exercise-actions no-print"><Button onClick={check} disabled={answered!==quiz.questions.length}><Check/>{lang==='en'?'Check answers':'جوابات دیکھیں'}</Button><Button variant="outline" onClick={()=>{setGiven({});setChecked(false);}}><RotateCcw/>{lang==='en'?'Try again':'دوبارہ کوشش'}</Button><span>{answered}/{quiz.questions.length} {lang==='en'?'answered':'جوابات'}</span></div>
   {checked?<div className="quiz-result" role="status"><strong>{lang==='en'?'Your score':'آپ کا اسکور'}: {correct}/{quiz.questions.length}</strong><span>{Array.from({length:3},(_,i)=><Star key={i} size={22} className={i<starsForScore(correct,quiz.questions.length)?'earned-star':'empty-star'}/>)}</span></div>:null}
 </div>;
}
