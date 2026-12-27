import { describe, test, expect } from 'bun:test';
import { starsForScore, certificateStatus } from '../src/lib/learning.ts';
import { exams } from '../src/data/exams.ts';
import { arabicNumbers } from '../src/data/numbers.ts';
import { extraRabiTopics, extraRabiPages } from '../src/data/rabi-extra.ts';
import { manzils } from '../src/data/quran-guide.ts';
import { islamPages } from '../src/data/islam.ts';
describe('book learning rules', () => {
  for (const exam of exams) {
    test(`chapter ${exam.chapter} has ten MCQs`, () => {
      expect(exam.mcqs.length).toBe(10);
      expect(exam.mcqs.every(q => q.type === 'mcq' && q.answer >= 0 && q.answer < q.options.length)).toBe(true);
    });
    test(`chapter ${exam.chapter} has ten written questions`, () => expect(exam.short.length).toBe(10));
  }
  test('ten Rabi topics with seven additional actual lessons', () => {
    expect(3 + extraRabiTopics.length).toBe(10);
    expect(extraRabiPages.length).toBe(7);
    expect(extraRabiPages.every(p => p.blocks.some(b => b.t === 'p'))).toBe(true);
  });
  test('Islam lesson has five pillars', () => {
    const table = islamPages[0].blocks.find(b => b.t === 'table');
    expect(table.rows.length).toBe(5);
  });
  test('counting digits have English names', () => {
    expect(arabicNumbers.filter(n => n.value < 10).map(n => n.english)).toEqual(['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine']);
  });
  test('the Quran has seven manzils with correct start/end ranges', () => {
    expect(manzils.length).toBe(7);
    expect(manzils[0]).toEqual({start:'Al-Fatihah (1)',end:'An-Nisa (4)'});
    expect(manzils[6]).toEqual({start:'Qaf (50)',end:'An-Nas (114)'});
  });
  test('stars reflect chapter MCQ score', () => {
    expect([0,1,6,7,8,9,10].map(n => starsForScore(n,10))).toEqual([0,1,1,2,2,3,3]);
  });
  test('certificate stays locked until all five chapters are checked', () => {
    expect(certificateStatus({ex1:{stars:3,correct:10,total:10}},0).eligible).toBe(false);
    const four=Object.fromEntries(['ex1','ex2','ex3','ex4'].map(id=>[id,{stars:3,correct:10,total:10}]));
    expect(certificateStatus(four,0).eligible).toBe(false);
  });
  test('certificate respects selected star requirement across five chapters', () => {
    const scores=Object.fromEntries(['ex1','ex2','ex3','ex4','ex5'].map(id=>[id,{stars:2,correct:8,total:10}]));
    expect(certificateStatus(scores,10).eligible).toBe(true);
    expect(certificateStatus(scores,11).eligible).toBe(false);
    expect(certificateStatus(scores,10).earned).toBe(10);
  });
  test('legacy topic quiz scores do not count towards certificate', () => {
    expect(certificateStatus({'q1.3':{stars:3,correct:7,total:7}},0).earned).toBe(0);
  });
});
