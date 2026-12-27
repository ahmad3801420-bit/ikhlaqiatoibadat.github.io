import type { Page } from './book';
export const manzils = [
  { start: 'Al-Fatihah (1)', end: 'An-Nisa (4)' },
  { start: 'Al-Ma’idah (5)', end: 'At-Tawbah (9)' },
  { start: 'Yunus (10)', end: 'An-Nahl (16)' },
  { start: 'Al-Isra (17)', end: 'Al-Furqan (25)' },
  { start: 'Ash-Shu’ara (26)', end: 'Ya-Sin (36)' },
  { start: 'As-Saffat (37)', end: 'Al-Hujurat (49)' },
  { start: 'Qaf (50)', end: 'An-Nas (114)' },
];
export const quranGuidePages: Page[] = [{
  kind: 'guide', topic: '3.3', title: { en: '3.3 Reading Ruku & Ayah Signs', ur: '٣.٣ رکوع اور آیت کے نشان سمجھیں' }
}, {
  kind: 'content', topic: '3.3', title: { en: '3.3 The Seven Manzils of the Holy Quran', ur: '٣.٣ قرآن پاک کی سات منزلیں' },
  blocks: [
    { t: 'h', text: { en: 'A Seven-Day Recitation Plan', ur: 'سات دن میں تلاوت کا منصوبہ' } },
    { t: 'p', text: { en: 'A manzil is one of seven traditional reading portions of the Quran. The portions are not exactly equal in length. They help a reader organise a complete recitation over seven days, one portion a day. They are reading divisions, not new surahs or extra verses. A juz (para) is different: the Quran has thirty juz, often used for a month-long plan.', ur: 'منزل قرآن کی تلاوت کے سات روایتی حصوں میں سے ایک ہے۔ ان کی لمبائی بالکل برابر نہیں۔ روز ایک حصہ پڑھ کر سات دن میں مکمل تلاوت کا منصوبہ بنایا جا سکتا ہے۔ یہ پڑھنے کی تقسیم ہے، نئی سورتیں یا اضافی آیات نہیں۔ پارہ الگ ہے: قرآن میں تیس پارے ہیں جو عموماً ماہانہ تلاوت کے لیے استعمال ہوتے ہیں۔' } },
    { t: 'table', head: [{ en: 'Manzil / Day', ur: 'منزل / دن' }, { en: 'Starts at', ur: 'آغاز' }, { en: 'Ends at', ur: 'اختتام' }], rows: manzils.map((m,i) => [{ en: String(i+1), ur: String(i+1) }, { en: m.start, ur: m.start }, { en: m.end, ur: m.end }]) },
    { t: 'p', text: { en: 'Look for “Manzil” or “منزل” with a number in the margin or index of your mushaf. Some editions do not print these labels. Use the starting surahs in this table to locate each portion. Ask your teacher to show you in your own copy. Beginners can read a smaller amount at a comfortable pace; this plan is a helpful option, not an obligation.', ur: 'اپنے مصحف کے حاشیے یا فہرست میں نمبر کے ساتھ منزل تلاش کرو۔ کچھ نسخوں میں یہ نشان نہیں ہوتا۔ جدول کی ابتدائی سورتوں سے حصہ پہچانو اور استاد سے اپنے قرآن میں دکھانے کو کہو۔ نئے پڑھنے والے اپنی آسانی سے تھوڑا پڑھ سکتے ہیں؛ یہ منصوبہ سہولت ہے، فرض نہیں۔' } },
    { t: 'apply', items: [{ en: 'Find the beginning of the second and seventh manzils with your teacher.', ur: 'استاد کے ساتھ دوسری اور ساتویں منزل کا آغاز تلاش کرو۔' }, { en: 'Compare the manzil label, juz number and ayah number in your own mushaf.', ur: 'اپنے مصحف میں منزل، پارہ اور آیت کے نمبروں کا فرق دیکھو۔' }] },
  ]
}];
