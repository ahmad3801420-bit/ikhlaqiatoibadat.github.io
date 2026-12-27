import type { Page } from './book';
import lantern from '@/assets/lantern-book.jpg';
export const islamPages: Page[] = [{
  kind: 'content', topic: '1.3', title: { en: '1.3 The Five Pillars of Islam', ur: '١.٣ اسلام کے پانچ ارکان' },
  blocks: [
    { t: 'h', text: { en: 'Five Foundations of Muslim Life', ur: 'مسلمان کی زندگی کی پانچ بنیادیں' } },
    { t: 'img', src: lantern, side: 'right', alt: { en: 'A lantern beside an open book', ur: 'کھلی کتاب کے پاس روشن چراغ' } },
    { t: 'p', text: { en: 'Islam is built on five pillars: Shahadah, Salah, Zakat, Sawm and Hajj. Like the strong foundations of a house, they support our life of worship. These are the pillars of Islam, not the six articles of Iman. Iman means belief in Allah, His angels, His books, His messengers, the Last Day and divine decree.', ur: 'اسلام کی پانچ بنیادیں ہیں: کلمۂ شہادت، نماز، زکوٰۃ، روزہ اور حج۔ گھر کی مضبوط بنیادوں کی طرح یہ ہماری عبادت کی زندگی کو سہارا دیتی ہیں۔ یہ اسلام کے ارکان ہیں، ایمان کے چھ ارکان نہیں۔ ایمان اللہ، فرشتوں، کتابوں، رسولوں، آخرت اور تقدیر پر یقین ہے۔' } },
    { t: 'table', head: [{ en: 'Pillar', ur: 'رکن' }, { en: 'What it means', ur: 'مطلب' }], rows: [
      [{ en: '1. Shahadah', ur: '١۔ کلمۂ شہادت' }, { en: 'Testify that none has the right to be worshipped except Allah, and Muhammad ﷺ is His Messenger.', ur: 'گواہی کہ اللہ کے سوا کوئی عبادت کے لائق نہیں اور محمد ﷺ اللہ کے رسول ہیں۔' }],
      [{ en: '2. Salah', ur: '٢۔ نماز' }, { en: 'Pray the five daily prayers, with wudu, at their appointed times.', ur: 'باوضو ہو کر وقت پر پانچ نمازیں ادا کرنا۔' }],
      [{ en: '3. Zakat', ur: '٣۔ زکوٰۃ' }, { en: 'Give the required share of eligible wealth to those entitled to receive it.', ur: 'شرائط پوری ہونے پر مال کا مقررہ حصہ مستحقین کو دینا۔' }],
      [{ en: '4. Sawm', ur: '٤۔ روزہ' }, { en: 'Fast in Ramadan from true dawn until sunset, when required and able.', ur: 'فرض ہونے اور استطاعت پر رمضان میں صبح صادق سے غروب تک روزہ رکھنا۔' }],
      [{ en: '5. Hajj', ur: '٥۔ حج' }, { en: 'Make the pilgrimage to Makkah once in a lifetime if physically and financially able.', ur: 'جسمانی اور مالی استطاعت ہو تو زندگی میں ایک بار مکہ مکرمہ کا حج کرنا۔' }],
    ] },
    { t: 'hadith', ref: { en: 'Sahih al-Bukhari 8; Sahih Muslim 16', ur: 'صحیح بخاری ٨؛ صحیح مسلم ١٦' }, text: { en: 'The Prophet ﷺ said: “Islam is built upon five”: testifying that none is worthy of worship but Allah and Muhammad is His Messenger, establishing prayer, giving zakat, pilgrimage and fasting Ramadan.', ur: 'نبی ﷺ نے فرمایا: اسلام کی بنیاد پانچ چیزوں پر ہے: کلمۂ شہادت، نماز قائم کرنا، زکوٰۃ دینا، حج اور رمضان کے روزے۔' } },
    { t: 'apply', items: [{ en: 'Name all five pillars to someone at home.', ur: 'گھر میں کسی کو پانچوں ارکان کے نام سناؤ۔' }, { en: 'Learn the meaning of Shahadah and practise your daily salah with an adult.', ur: 'کلمۂ شہادت کا مطلب سیکھو اور بڑوں کے ساتھ نماز کی مشق کرو۔' }] },
  ]
}, {
  kind: 'content', topic: '1.3', title: { en: '1.3 Worship that Shapes Our Character', ur: '١.٣ عبادت سے اچھا کردار' },
  blocks: [
    { t: 'p', text: { en: 'Salah teaches us to remember Allah. Zakat teaches generosity. Sawm teaches patience and self-control. Hajj reminds us that Muslims of every country are one community. We practise these acts with sincerity, kindness and care for others. Children learn gradually with a parent or teacher; the obligations have conditions explained by qualified teachers.', ur: 'نماز اللہ کی یاد، زکوٰۃ سخاوت اور روزہ صبر و ضبط سکھاتا ہے۔ حج یاد دلاتا ہے کہ ہر ملک کے مسلمان ایک امت ہیں۔ عبادت اخلاص، نرمی اور دوسروں کے خیال کے ساتھ کریں۔ بچے والدین یا استاد سے آہستہ آہستہ سیکھیں؛ فرائض کی شرائط مستند استاد سے سمجھیں۔' } },
    { t: 'ayah', ar: 'وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ', ref: { en: 'Surah Al-Baqarah 2:43 (excerpt)', ur: 'سورۃ البقرہ ٢:٤٣، اقتباس' }, text: { en: '“Establish prayer and give zakat.”', ur: 'نماز قائم کرو اور زکوٰۃ دو۔' } },
    { t: 'story', title: { en: 'Bilal (R.A): Faith and the Call to Prayer', ur: 'حضرت بلالؓ: ایمان اور اذان' }, text: { en: 'Bilal (R.A) remained firm in his belief in One Allah despite suffering. Later he became the Prophet’s ﷺ muadhdhin, calling people to salah. His courage reminds us that belief in the heart should lead to worship and good actions.', ur: 'حضرت بلالؓ تکلیف کے باوجود ایک اللہ پر ایمان میں ثابت قدم رہے۔ بعد میں آپ نبی ﷺ کے مؤذن بنے اور لوگوں کو نماز کی طرف بلایا۔ اُن کی ہمت ہمیں بتاتی ہے کہ دل کا یقین عبادت اور نیک اعمال میں نظر آنا چاہیے۔' } },
    { t: 'apply', items: [{ en: 'Make a five-pillar poster in your notebook.', ur: 'اپنی کاپی میں پانچ ارکان کا چارٹ بناؤ۔' }, { en: 'Share something with a person in need and remember Allah with gratitude.', ur: 'ضرورت مند کے ساتھ کچھ بانٹو اور اللہ کا شکر ادا کرو۔' }] },
  ]
}];
