import type { Bi, Question } from "./book";

export type ShortQ = { q: Bi; a: Bi };
export type Exam = {
  id: string;
  chapter: string;
  title: Bi;
  mcqs: Question[];
  short: ShortQ[];
};

const mcq = (en: string, ur: string, opts: [string, string][], answer: number): Question => ({
  type: "mcq",
  q: { en, ur },
  options: opts.map(([e, u]) => ({ en: e, ur: u })),
  answer,
});

export const exams: Exam[] = [
  {
    id: "ex1",
    chapter: "1",
    title: { en: "Chapter 1 Exercise — Faith & Gratitude", ur: "باب ١ کی مشق — ایمان اور شکر" },
    mcqs: [
      mcq("Who created the whole universe?", "پوری کائنات کو کس نے پیدا کیا؟", [["Allah", "اللہ"], ["The angels", "فرشتوں نے"], ["The sun", "سورج نے"], ["People", "لوگوں نے"]], 0),
      mcq("How many pillars does Islam have?", "اسلام کے ارکان کتنے ہیں؟", [["Three", "تین"], ["Five", "پانچ"], ["Six", "چھ"], ["Seven", "سات"]], 1),
      mcq("How many pillars does Iman have?", "ایمان کے ارکان کتنے ہیں؟", [["Five", "پانچ"], ["Six", "چھ"], ["Four", "چار"], ["Ten", "دس"]], 1),
      mcq("The first pillar of Islam is:", "اسلام کا پہلا رکن ہے:", [["Salah", "نماز"], ["Sawm", "روزہ"], ["Shahadah (Kalimah)", "شہادت (کلمہ)"], ["Hajj", "حج"]], 2),
      mcq("The last book of Allah is:", "اللہ کی آخری کتاب ہے:", [["Tawrah", "تورات"], ["Zabur", "زبور"], ["Injeel", "انجیل"], ["The Quran", "قرآن مجید"]], 3),
      mcq("Our beloved Prophet's name is:", "ہمارے پیارے نبی کا نام ہے:", [["Muhammad ﷺ", "محمد ﷺ"], ["Musa (A.S)", "موسیٰ علیہ السلام"], ["Isa (A.S)", "عیسیٰ علیہ السلام"], ["Nuh (A.S)", "نوح علیہ السلام"]], 0),
      mcq("Angels are created from:", "فرشتے کس چیز سے بنے ہیں؟", [["Clay", "مٹی"], ["Light (Noor)", "نور"], ["Fire", "آگ"], ["Water", "پانی"]], 1),
      mcq("Saying Alhamdulillah is an act of:", "الحمد للہ کہنا کیا ہے؟", [["Gratitude", "شکر"], ["Anger", "غصہ"], ["Play", "کھیل"], ["Sleep", "نیند"]], 0),
      mcq("Which companion kept saying “Ahad, Ahad”?", "کون سے صحابی ’’احد، احد‘‘ کہتے رہے؟", [["Bilal (R.A)", "حضرت بلالؓ"], ["Umar (R.A)", "حضرت عمرؓ"], ["Ali (R.A)", "حضرت علیؓ"], ["Anas (R.A)", "حضرت انسؓ"]], 0),
      mcq("Belief in the Last Day means:", "آخرت پر ایمان کا مطلب ہے:", [["Nothing matters", "کچھ اہم نہیں"], ["Every deed is counted", "ہر عمل کا حساب ہے"], ["Only rich people are judged", "صرف امیر لوگوں کا حساب"], ["Life never ends", "زندگی کبھی ختم نہیں ہوتی"]], 1),
    ],
    short: [
      { q: { en: "Write three blessings of Allah that you use every day.", ur: "اللہ کی تین نعمتیں لکھو جو تم روز استعمال کرتے ہو۔" }, a: { en: "For example: eyes to see, food to eat, and parents who care for me.", ur: "مثلاً: دیکھنے کے لیے آنکھیں، کھانا، اور والدین۔" } },
      { q: { en: "Name the five pillars of Islam.", ur: "اسلام کے پانچ ارکان کے نام لکھو۔" }, a: { en: "Shahadah, Salah, Zakat, Sawm and Hajj.", ur: "کلمۂ شہادت، نماز، زکوٰۃ، روزہ اور حج۔" } },
      { q: { en: "Name the six pillars of Iman.", ur: "ایمان کے چھ ارکان کے نام لکھو۔" }, a: { en: "Belief in Allah, His angels, His books, His messengers, the Last Day and divine decree.", ur: "اللہ، فرشتوں، کتابوں، رسولوں، آخرت اور تقدیر پر ایمان۔" } },
      { q: { en: "What is the difference between Islam and Iman?", ur: "اسلام اور ایمان میں کیا فرق ہے؟" }, a: { en: "Islam is what we do with our body (actions of worship); Iman is what we believe in the heart.", ur: "اسلام جسم کے اعمال ہیں اور ایمان دل کا یقین ہے۔" } },
      { q: { en: "Why do we say Bismillah before starting work?", ur: "کام شروع کرنے سے پہلے بسم اللہ کیوں کہتے ہیں؟" }, a: { en: "To begin with Allah's name so He puts barakah in our work.", ur: "تاکہ اللہ کے نام سے آغاز ہو اور کام میں برکت ہو۔" } },
      { q: { en: "Who was the first Prophet and who was the last?", ur: "پہلے نبی کون تھے اور آخری کون؟" }, a: { en: "Adam (A.S) was the first; Muhammad ﷺ is the last.", ur: "پہلے حضرت آدم علیہ السلام، آخری حضرت محمد ﷺ۔" } },
      { q: { en: "Write two ways to thank Allah without words.", ur: "بغیر الفاظ کے اللہ کا شکر ادا کرنے کے دو طریقے لکھو۔" }, a: { en: "Use His gifts obediently and help someone who has less.", ur: "نعمتوں کو نیکی میں استعمال کرو اور ضرورت مند کی مدد کرو۔" } },
      { q: { en: "What do angels do?", ur: "فرشتے کیا کام کرتے ہیں؟" }, a: { en: "They obey Allah always and carry out His commands, like writing our deeds.", ur: "وہ ہمیشہ اللہ کی اطاعت کرتے اور اُس کے احکام بجا لاتے ہیں، جیسے اعمال لکھنا۔" } },
      { q: { en: "Why did Bilal (R.A) not give up his faith?", ur: "حضرت بلالؓ نے ایمان کیوں نہ چھوڑا؟" }, a: { en: "Because his heart was certain that Allah is One and no pain is bigger than that truth.", ur: "کیونکہ اُن کے دل کو یقین تھا کہ اللہ ایک ہے، اور کوئی تکلیف اِس سچائی سے بڑی نہیں۔" } },
      { q: { en: "Write one hidden good deed you can do today.", ur: "آج تم کون سی چھپی ہوئی نیکی کر سکتے ہو؟" }, a: { en: "For example: quietly tidy the room or give sadaqah without telling anyone.", ur: "مثلاً: خاموشی سے کمرہ صاف کرنا یا چپکے سے صدقہ دینا۔" } },
    ],
  },
  {
    id: "ex2",
    chapter: "2",
    title: { en: "Chapter 2 Exercise — Character & Manners", ur: "باب ٢ کی مشق — کردار اور آداب" },
    mcqs: [
      mcq("The Islamic greeting is:", "اسلامی سلام ہے:", [["Assalamu Alaikum", "السلام علیکم"], ["Good morning", "گڈ مارننگ"], ["Hello", "ہیلو"], ["Bye", "بائے"]], 0),
      mcq("We should eat with which hand?", "ہمیں کس ہاتھ سے کھانا چاہیے؟", [["Left", "بائیں"], ["Right", "دائیں"], ["Both", "دونوں"], ["Any", "کوئی بھی"]], 1),
      mcq("Before eating we say:", "کھانے سے پہلے کہتے ہیں:", [["Alhamdulillah", "الحمد للہ"], ["Bismillah", "بسم اللہ"], ["Subhanallah", "سبحان اللہ"], ["Ameen", "آمین"]], 1),
      mcq("The Prophet ﷺ was known before prophethood as:", "نبوت سے پہلے نبی ﷺ مشہور تھے:", [["As-Sadiq al-Ameen", "الصادق الامین"], ["Al-Faruq", "الفاروق"], ["As-Siddiq", "الصدیق"], ["Al-Ghani", "الغنی"]], 0),
      mcq("Truthfulness leads a person to:", "سچائی انسان کو لے جاتی ہے:", [["Loss", "نقصان"], ["Jannah", "جنت"], ["Trouble", "مشکل"], ["Fame only", "صرف شہرت"]], 1),
      mcq("When someone sneezes and says Alhamdulillah we reply:", "چھینک پر الحمد للہ کے جواب میں کہتے ہیں:", [["Yarhamukallah", "یرحمک اللہ"], ["Ameen", "آمین"], ["Jazakallah", "جزاک اللہ"], ["Mashallah", "ماشاء اللہ"]], 0),
      mcq("Respecting parents is:", "والدین کا احترام ہے:", [["Optional", "مرضی کی بات"], ["A great worship", "بہت بڑی عبادت"], ["Only for adults", "صرف بڑوں کے لیے"], ["Not needed", "ضروری نہیں"]], 1),
      mcq("Backbiting means:", "غیبت کا مطلب ہے:", [["Praising someone", "تعریف کرنا"], ["Speaking behind someone in a bad way", "پیٹھ پیچھے بُری بات کہنا"], ["Helping someone", "مدد کرنا"], ["Giving a gift", "تحفہ دینا"]], 1),
      mcq("A Muslim keeps a promise because it is a:", "مسلمان وعدہ پورا کرتا ہے کیونکہ یہ ہے:", [["Trust (amanah)", "امانت"], ["Game", "کھیل"], ["Choice", "مرضی"], ["Habit only", "صرف عادت"]], 0),
      mcq("Smiling at your brother is:", "بھائی کے سامنے مسکرانا ہے:", [["A sadaqah", "صدقہ"], ["A waste", "ضیاع"], ["A sin", "گناہ"], ["Nothing", "کچھ نہیں"]], 0),
    ],
    short: [
      { q: { en: "Write the meaning of Assalamu Alaikum.", ur: "السلام علیکم کا مطلب لکھو۔" }, a: { en: "Peace be upon you.", ur: "آپ پر سلامتی ہو۔" } },
      { q: { en: "List four table manners of a Muslim child.", ur: "مسلمان بچے کے چار دسترخوان کے آداب لکھو۔" }, a: { en: "Say Bismillah, eat with the right hand, eat from what is near you, and say Alhamdulillah at the end.", ur: "بسم اللہ کہنا، دائیں ہاتھ سے کھانا، اپنے سامنے سے کھانا، آخر میں الحمد للہ کہنا۔" } },
      { q: { en: "Why was the Prophet ﷺ called Al-Ameen?", ur: "نبی ﷺ کو الامین کیوں کہا جاتا تھا؟" }, a: { en: "Because people trusted him completely with their belongings and their words.", ur: "کیونکہ لوگ اپنی امانتوں اور باتوں میں اُن پر مکمل بھروسہ کرتے تھے۔" } },
      { q: { en: "How should we speak to our parents?", ur: "والدین سے کیسے بات کرنی چاہیے؟" }, a: { en: "Softly, politely and never saying 'uff' to them.", ur: "نرمی اور ادب سے، اور کبھی ’’اُف‘‘ نہ کہنا۔" } },
      { q: { en: "Write two duas you say every day and when.", ur: "دو دعائیں لکھو جو تم روز پڑھتے ہو اور کب۔" }, a: { en: "Dua before sleeping and dua when leaving the house.", ur: "سوتے وقت کی دعا اور گھر سے نکلنے کی دعا۔" } },
      { q: { en: "What should you do when you break something by mistake?", ur: "غلطی سے کوئی چیز ٹوٹ جائے تو کیا کرنا چاہیے؟" }, a: { en: "Tell the truth, say sorry and try to fix or replace it.", ur: "سچ بولو، معافی مانگو اور تلافی کی کوشش کرو۔" } },
      { q: { en: "Give one example of the Prophet's ﷺ kindness to children.", ur: "بچوں پر نبی ﷺ کی شفقت کی ایک مثال لکھو۔" }, a: { en: "He shortened his prayer when he heard a baby crying, and he played with Hasan and Husain (R.A).", ur: "بچے کے رونے پر نماز مختصر فرما دی، اور حسن و حسینؓ کے ساتھ کھیلتے تھے۔" } },
      { q: { en: "Why is cleanliness part of Iman?", ur: "صفائی ایمان کا حصہ کیوں ہے؟" }, a: { en: "Because a clean body, clothes and place prepare us to stand before Allah in prayer.", ur: "کیونکہ صاف جسم، لباس اور جگہ ہمیں اللہ کے سامنے کھڑا ہونے کے لیے تیار کرتی ہے۔" } },
      { q: { en: "What is the reward of helping a neighbour?", ur: "پڑوسی کی مدد کا اجر کیا ہے؟" }, a: { en: "Allah loves such a person and the Prophet ﷺ said the best neighbour is best to Allah.", ur: "اللہ ایسے شخص سے محبت کرتا ہے، اور نبی ﷺ نے بہترین پڑوسی کو بہترین فرمایا۔" } },
      { q: { en: "Write a promise you will keep this week.", ur: "اِس ہفتے کا ایک وعدہ لکھو جو تم پورا کرو گے۔" }, a: { en: "For example: I will speak truthfully even when it is difficult.", ur: "مثلاً: میں مشکل وقت میں بھی سچ بولوں گا۔" } },
    ],
  },
  {
    id: "ex3",
    chapter: "3",
    title: { en: "Chapter 3 Exercise — Worship & the Quran", ur: "باب ٣ کی مشق — عبادات اور قرآن" },
    mcqs: [
      mcq("How many fard salah are there in a day?", "دن میں کتنی فرض نمازیں ہیں؟", [["Three", "تین"], ["Four", "چار"], ["Five", "پانچ"], ["Six", "چھ"]], 2),
      mcq("Wudu is broken by:", "وضو ٹوٹتا ہے:", [["Reading Quran", "قرآن پڑھنے سے"], ["Sleeping deeply", "گہری نیند سے"], ["Walking", "چلنے سے"], ["Smiling", "مسکرانے سے"]], 1),
      mcq("Fasting is obligatory in the month of:", "روزے فرض ہیں مہینے میں:", [["Rajab", "رجب"], ["Shaban", "شعبان"], ["Ramadan", "رمضان"], ["Muharram", "محرم"]], 2),
      mcq("Zakat is usually:", "زکوٰۃ عام طور پر ہے:", [["2.5% of saved wealth", "جمع مال کا ٢.٥٪"], ["10% of income", "آمدنی کا ١٠٪"], ["Any amount", "کوئی بھی رقم"], ["Once in life", "زندگی میں ایک بار"]], 0),
      mcq("How many surahs are in the Quran?", "قرآن میں کتنی سورتیں ہیں؟", [["104", "١٠٤"], ["114", "١١٤"], ["124", "١٢٤"], ["144", "١٤٤"]], 1),
      mcq("How many manzils are in the Quran?", "قرآن میں کتنی منزلیں ہیں؟", [["5", "٥"], ["7", "٧"], ["30", "٣٠"], ["114", "١١٤"]], 1),
      mcq("The ruku sign is the Arabic letter:", "رکوع کا نشان کون سا عربی حرف ہے؟", [["ع (ain)", "ع"], ["م (meem)", "م"], ["ص (sad)", "ص"], ["ق (qaf)", "ق"]], 0),
      mcq("The number inside the round sign at the end of a verse is:", "آیت کے آخر گول نشان کے اندر کا نمبر ہے:", [["Page number", "صفحہ نمبر"], ["Ayah number in the surah", "سورۃ میں آیت کا نمبر"], ["Para number", "پارہ نمبر"], ["Ruku number", "رکوع نمبر"]], 1),
      mcq("Total ayahs in the Quran are about:", "قرآن کی کل آیات تقریباً ہیں:", [["5236", "٥٢٣٦"], ["6236", "٦٢٣٦"], ["6666", "٦٦٦٦"], ["558", "٥٥٨"]], 1),
      mcq("The Arabic digit ٨ means:", "عربی ہندسہ ٨ کا مطلب ہے:", [["Six", "چھ"], ["Seven", "سات"], ["Eight", "آٹھ"], ["Nine", "نو"]], 2),
    ],
    short: [
      { q: { en: "Name the five daily prayers in order.", ur: "پانچوں نمازوں کے نام ترتیب سے لکھو۔" }, a: { en: "Fajr, Zuhr, Asr, Maghrib and Isha.", ur: "فجر، ظہر، عصر، مغرب اور عشاء۔" } },
      { q: { en: "Write the steps of wudu in order.", ur: "وضو کے مراحل ترتیب سے لکھو۔" }, a: { en: "Hands, mouth, nose, face, arms to elbows, wiping the head, ears, then feet.", ur: "ہاتھ، کلی، ناک، چہرہ، کہنیوں تک بازو، سر کا مسح، کان، پھر پاؤں۔" } },
      { q: { en: "What is the difference between an ayah and a surah?", ur: "آیت اور سورۃ میں کیا فرق ہے؟" }, a: { en: "An ayah is one verse; a surah is a full chapter made of many ayahs.", ur: "آیت ایک جملہ ہے، سورۃ کئی آیات کا مکمل باب ہے۔" } },
      { q: { en: "What does the ruku sign tell a reader?", ur: "رکوع کا نشان قاری کو کیا بتاتا ہے؟" }, a: { en: "That a complete subject has ended and it is a good place to bow or pause.", ur: "کہ ایک مضمون مکمل ہوا اور یہاں رکوع یا وقفہ مناسب ہے۔" } },
      { q: { en: "Why were the manzils made?", ur: "منزلیں کیوں بنائی گئیں؟" }, a: { en: "So a reader can finish the whole Quran in seven days, one manzil a day.", ur: "تاکہ قاری سات دن میں، روزانہ ایک منزل پڑھ کر، قرآن مکمل کر سکے۔" } },
      { q: { en: "Write the Arabic digits from 0 to 9.", ur: "٠ سے ٩ تک عربی ہندسے لکھو۔" }, a: { en: "٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩", ur: "٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩" } },
      { q: { en: "Who must give zakat and who receives it?", ur: "زکوٰۃ کون دیتا ہے اور کون لیتا ہے؟" }, a: { en: "A Muslim with wealth above the nisab gives it; the poor and needy receive it.", ur: "نصاب سے زیادہ مال والا مسلمان دیتا ہے، فقراء و مساکین لیتے ہیں۔" } },
      { q: { en: "Name two things that break the fast.", ur: "دو چیزیں لکھو جن سے روزہ ٹوٹتا ہے۔" }, a: { en: "Eating and drinking on purpose during fasting hours.", ur: "روزے کے وقت جان بوجھ کر کھانا اور پینا۔" } },
      { q: { en: "How many paras (juz) are in the Quran and why were they made?", ur: "قرآن میں کتنے پارے ہیں اور کیوں بنائے گئے؟" }, a: { en: "Thirty, so the Quran can be completed in a month.", ur: "تیس، تاکہ ایک مہینے میں قرآن مکمل ہو سکے۔" } },
      { q: { en: "Write one adab (manner) of touching and reading the Quran.", ur: "قرآن کو چھونے اور پڑھنے کا ایک ادب لکھو۔" }, a: { en: "Be in wudu, sit respectfully and read slowly with tajweed.", ur: "باوضو ہو کر، ادب سے بیٹھ کر، تجوید کے ساتھ آہستہ پڑھنا۔" } },
    ],
  },
  {
    id: "ex4",
    chapter: "4",
    title: { en: "Chapter 4 Exercise — Rabi' al-Awwal", ur: "باب ٤ کی مشق — ربیع الاول" },
    mcqs: [
      mcq("Rabi' al-Awwal is which month of the Islamic year?", "ربیع الاول اسلامی سال کا کون سا مہینہ ہے؟", [["First", "پہلا"], ["Second", "دوسرا"], ["Third", "تیسرا"], ["Fourth", "چوتھا"]], 2),
      mcq("The Prophet ﷺ was born in the year of:", "نبی ﷺ کس سال پیدا ہوئے؟", [["The Elephant", "عام الفیل"], ["The Flood", "طوفان"], ["The Famine", "قحط"], ["The Treaty", "معاہدہ"]], 0),
      mcq("The Prophet's ﷺ mother was:", "نبی ﷺ کی والدہ تھیں:", [["Aminah (R.A)", "حضرت آمنہؓ"], ["Halimah (R.A)", "حضرت حلیمہؓ"], ["Khadijah (R.A)", "حضرت خدیجہؓ"], ["Fatimah (R.A)", "حضرت فاطمہؓ"]], 0),
      mcq("His blessed foster mother was:", "آپ ﷺ کی رضاعی والدہ تھیں:", [["Halimah as-Sa'diyah", "حلیمہ سعدیہؓ"], ["Sumayyah", "سمیہؓ"], ["Asma", "اسماءؓ"], ["Hafsah", "حفصہؓ"]], 0),
      mcq("The Prophet ﷺ was born in:", "نبی ﷺ کہاں پیدا ہوئے؟", [["Madinah", "مدینہ"], ["Makkah", "مکہ"], ["Taif", "طائف"], ["Sham", "شام"]], 1),
      mcq("The Hijrah journey ended in:", "ہجرت کا سفر کہاں ختم ہوا؟", [["Makkah", "مکہ"], ["Madinah", "مدینہ"], ["Yemen", "یمن"], ["Egypt", "مصر"]], 1),
      mcq("Sending salawat on the Prophet ﷺ is called:", "نبی ﷺ پر درود بھیجنے کو کہتے ہیں:", [["Durood", "درود"], ["Dua", "دعا"], ["Dhikr only", "صرف ذکر"], ["Tasbih", "تسبیح"]], 0),
      mcq("The best way to show love for the Prophet ﷺ is:", "نبی ﷺ سے محبت کا بہترین طریقہ ہے:", [["Following his Sunnah", "اُن کی سنت پر عمل"], ["Only decorating", "صرف سجاوٹ"], ["Only talking", "صرف باتیں"], ["Nothing", "کچھ نہیں"]], 0),
      mcq("His grandfather who cared for him was:", "آپ ﷺ کی پرورش کرنے والے دادا تھے:", [["Abdul Muttalib", "عبد المطلب"], ["Abu Talib", "ابو طالب"], ["Abbas", "عباسؓ"], ["Hamzah", "حمزہؓ"]], 0),
      mcq("The Prophet ﷺ was sent as:", "نبی ﷺ بھیجے گئے:", [["A mercy to all worlds", "تمام جہانوں کے لیے رحمت"], ["A king", "بادشاہ"], ["A poet", "شاعر"], ["A trader only", "صرف تاجر"]], 0),
    ],
    short: [
      { q: { en: "What does the name 'Rabi' al-Awwal' mean?", ur: "’’ربیع الاول‘‘ کے نام کا مطلب کیا ہے؟" }, a: { en: "The first spring — the month that brought the springtime of guidance.", ur: "پہلی بہار — وہ مہینہ جو ہدایت کی بہار لایا۔" } },
      { q: { en: "Write three things you can do in this month.", ur: "اِس مہینے میں کرنے والے تین کام لکھو۔" }, a: { en: "Read Seerah, send durood often, and follow one new Sunnah each day.", ur: "سیرت پڑھو، کثرت سے درود بھیجو، اور روز ایک نئی سنت اپناؤ۔" } },
      { q: { en: "Who was Halimah as-Sa'diyah (R.A)?", ur: "حضرت حلیمہ سعدیہؓ کون تھیں؟" }, a: { en: "The foster mother of the Prophet ﷺ whose home filled with barakah.", ur: "نبی ﷺ کی رضاعی والدہ، جن کا گھر برکتوں سے بھر گیا۔" } },
      { q: { en: "What is durood and what is its reward?", ur: "درود کیا ہے اور اِس کا اجر کیا ہے؟" }, a: { en: "Sending blessings on the Prophet ﷺ; Allah sends ten mercies for every one durood.", ur: "نبی ﷺ پر رحمت بھیجنا؛ ایک درود پر اللہ دس رحمتیں بھیجتا ہے۔" } },
      { q: { en: "Name two Sunnahs of eating.", ur: "کھانے کی دو سنتیں لکھو۔" }, a: { en: "Saying Bismillah and eating with the right hand.", ur: "بسم اللہ کہنا اور دائیں ہاتھ سے کھانا۔" } },
      { q: { en: "Why did the Prophet ﷺ migrate to Madinah?", ur: "نبی ﷺ نے مدینہ ہجرت کیوں فرمائی؟" }, a: { en: "To protect the believers and build a community where Islam could grow.", ur: "مومنوں کی حفاظت اور ایسا معاشرہ بنانے کے لیے جہاں اسلام پھیل سکے۔" } },
      { q: { en: "How should love of the Prophet ﷺ appear in our manners?", ur: "نبی ﷺ کی محبت ہمارے اخلاق میں کیسے نظر آئے؟" }, a: { en: "By being truthful, gentle, forgiving and helpful, just as he was.", ur: "سچائی، نرمی، معافی اور مدد کے ذریعے، جیسے آپ ﷺ تھے۔" } },
      { q: { en: "Write the names of the Prophet's ﷺ parents.", ur: "نبی ﷺ کے والدین کے نام لکھو۔" }, a: { en: "Abdullah and Aminah (R.A).", ur: "حضرت عبد اللہ اور حضرت آمنہؓ۔" } },
      { q: { en: "What lesson do we learn from the Prophet's ﷺ childhood?", ur: "نبی ﷺ کے بچپن سے کیا سبق ملتا ہے؟" }, a: { en: "That patience, honesty and good manners begin in childhood.", ur: "صبر، سچائی اور اچھے اخلاق بچپن ہی سے شروع ہوتے ہیں۔" } },
      { q: { en: "Make a small plan for the 12 days of Rabi' al-Awwal.", ur: "ربیع الاول کے بارہ دنوں کا ایک چھوٹا منصوبہ بناؤ۔" }, a: { en: "For example: one Seerah page, 100 durood and one act of kindness each day.", ur: "مثلاً: روزانہ ایک صفحہ سیرت، ١٠٠ درود اور ایک نیکی۔" } },
    ],
  },
];
