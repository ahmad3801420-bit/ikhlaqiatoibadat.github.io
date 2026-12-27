import type { Bi, Page } from "./book";
import architecture from "@/assets/architecture.jpg";
import childrenMadinah from "@/assets/children-madinah.jpg";
import dawnMadinah from "@/assets/dawn-madinah.jpg";
import familySalam from "@/assets/family-salam.jpg";
import lanternBook from "@/assets/lantern-book.jpg";
import nature from "@/assets/nature.jpg";
import quran from "@/assets/quran.jpg";

export const namazStoryTopics: { id: string; title: Bi }[] = [
  { id: "5.4", title: { en: "5.4 Anbiya (Prophets) & Their Love for Salah", ur: "٥.٤ انبیائے کرامؑ اور نماز سے محبت" } },
  { id: "5.5", title: { en: "5.5 Prophet Muhammad ﷺ — The Joy of His Eyes", ur: "٥.٥ پیارے نبی کریم ﷺ — نماز آنکھوں کی ٹھنڈک" } },
  { id: "5.6", title: { en: "5.6 Brave Sahaba Who Never Missed a Prayer", ur: "٥.٦ بہادر صحابہ کرامؓ اور نماز سے عشق" } },
  { id: "5.7", title: { en: "5.7 Bilal (R.A) & Blessed Women — Steps to Jannah", ur: "٥.٧ حضرت بلالؓ اور صالح خواتین کی نمازیں" } },
  { id: "5.8", title: { en: "5.8 Great Imams — Finding Sweetness in Every Rak‘ah", ur: "٥.٨ ائمہ کرامؒ — ہر رکعت کی مٹھاس" } },
  { id: "5.9", title: { en: "5.9 Awliya Allah — Stories of Calm & Lasting Joy", ur: "٥.٩ اولیائے کرامؒ — سکون اور خوشی کے واقعات" } },
];

export const namazStoryPages: Page[] = [
  /* ===================== 5.4 — ANBIYA (Page 1 of 2) ===================== */
  {
    kind: "content",
    topic: "5.4",
    title: {
      en: "5.4 Anbiya (Prophets) & Their Love for Salah (Page 1 of 2)",
      ur: "٥.٤ انبیائے کرامؑ اور نماز سے محبت (صفحہ ١ از ٢)",
    },
    blocks: [
      { t: "h", text: { en: "The Best Friends of Allah Loved to Pray", ur: "اللہ کے سب سے پیارے بندے نماز کے عاشق تھے" } },
      {
        t: "img",
        src: nature,
        side: "right",
        alt: {
          en: "Majestic mountains under a quiet sky of gratitude and prayer",
          ur: "شکر اور عبادت کی یاد دلانے والے پرسکون پہاڑ اور آسمان",
        },
      },
      {
        t: "p",
        text: {
          en: "Did you know that Salah was not only given to our Ummah? Every great Prophet chosen by Allah — Ibrahim, Isma‘il, Musa, Zakariyya, Isa and Muhammad (peace be upon them all) — prayed joyfully and called their families to prayer! When we stand on our prayer mat, we walk in the golden footsteps of all the Prophets!",
          ur: "کیا تم جانتے ہو کہ نماز صرف ہماری امت کے لیے نہیں تھی؟ اللہ کے ہر عظیم نبی — حضرت ابراہیم، اسماعیل، موسیٰ، زکریا، عیسیٰ اور محمد (علیہم السلام و صلوۃ) — نے خوشی اور محبت سے نماز پڑھی اور اپنے بچوں اور گھر والوں کو نماز کی دعوت دی! جب ہم جائے نماز پر کھڑے ہوتے ہیں تو ہم تمام انبیائے کرامؑ کے نورانی نقشِ قدم پر چلتے ہیں!",
        },
      },
      {
        t: "story",
        title: {
          en: "Story 1 · Prophet Ibrahim (A.S) — A Father’s Loving Dua for Us!",
          ur: "کہانی ١ · حضرت ابراہیمؑ — ہمارے لیے ایک باپ کی پیاری دعا!",
        },
        text: {
          en: "Imagine standing in the wide desert valley of Makkah thousands of years ago. There were no tall buildings, no shops, and no busy streets — only sand, hills, and the sacred House of Allah (the Ka‘bah) that Prophet Ibrahim (A.S) and his young son Isma‘il (A.S) had built with their own hands! When Ibrahim (A.S) lifted both hands to the sky to ask Allah for the greatest gift in the whole world for his family and all his children to come — what did he ask for? Did he ask for gold castles? Piles of jewels? A kingdom? No! With tears of joy and love flowing down his beard, he begged Allah for one treasure greater than gold: “My Lord, make me an establisher of prayer, and from my descendants! Our Lord, accept my supplication!” (Surah Ibrahim 14:40). Think about that for a second — thousands of years before you were even born, Prophet Ibrahim (A.S) raised his hands and made dua for YOU to love Salah! Every time you unroll your prayer mat and smile, you are answering the blessed dua of the father of the Prophets!",
          ur: "تصور کرو ہزاروں سال پہلے مکہ کی پُرسکون وادی میں کھڑا ایک منظر۔ وہاں نہ اونچی عمارتیں تھیں، نہ بازار، نہ بھیڑ بھاڑ — صرف ریت، پہاڑ اور اللہ کا وہ مقدس گھر (کعبۃ اللہ) جسے حضرت ابراہیمؑ اور اُن کے پیارے بیٹے حضرت اسماعیلؑ نے اپنے ہاتھوں سے تعمیر کیا تھا! جب حضرت ابراہیمؑ نے دونوں ہاتھ آسمان کی طرف اٹھا کر اپنی اولاد کے لیے دنیا کا سب سے بڑا تحفہ مانگا — تو کیا اُنہوں نے سونے کے محل مانگے؟ ہیروں کے خزانے مانگے؟ بڑی بادشاہت مانگی؟ ہرگز نہیں! اُن کی آنکھوں میں محبت کے آنسو تھے اور لبوں پر ایک ہی دعا تھی: ’’اے میرے رب! مجھے نماز قائم کرنے والا بنا اور میری اولاد میں سے بھی! اے ہمارے رب، میری دعا قبول فرما!‘‘ (سورۃ ابراہیم ١٤:٤٠)۔ ایک لمحہ سوچو — تمہارے پیدا ہونے سے ہزاروں سال پہلے حضرت ابراہیمؑ نے ہاتھ اٹھا کر تمہارے لیے دعا مانگی تھی کہ تم نمازی بنو! جب تم مسکرا کر جائے نماز بچھاتے ہو تو تم خلیل اللہ کی دعا پوری کر رہے ہوتے ہو!",
        },
      },
      {
        t: "ayah",
        ar: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
        ref: { en: "Surah Ibrahim 14:40", ur: "سورۃ ابراہیم ١٤:٤٠" },
        text: {
          en: "“My Lord, make me an establisher of prayer, and [many] from my descendants. Our Lord, and accept my supplication.”",
          ur: "’’اے میرے رب! مجھے اور میری اولاد کو نماز قائم کرنے والا بنا۔ اے ہمارے رب، میری دعا قبول فرما۔‘‘",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Learn Prophet Ibrahim’s (A.S) short Arabic dua above and whisper it in your next prayer for yourself and your whole family!",
            ur: "حضرت ابراہیمؑ کی اوپر والی مختصر عربی دعا یاد کر کے اپنی اگلی نماز میں اپنے اور پورے گھر کے لیے پڑھو!",
          },
        ],
      },
    ],
  },

  /* ===================== 5.4 — ANBIYA (Page 2 of 2) ===================== */
  {
    kind: "content",
    topic: "5.4",
    title: {
      en: "5.4 Anbiya (Prophets) & Their Love for Salah (Page 2 of 2)",
      ur: "٥.٤ انبیائے کرامؑ اور نماز سے محبت (صفحہ ٢ از ٢)",
    },
    blocks: [
      {
        t: "story",
        title: {
          en: "Story 2 · Prophet Zakariyya (A.S) — Answered Right Inside Salah!",
          ur: "کہانی ٢ · حضرت زکریاؑ — نماز کے دوران دعا کی خوبصورت قبولیت!",
        },
        text: {
          en: "Prophet Zakariyya (A.S) was a gentle, white-haired Prophet who spent his days serving inside the sacred prayer house. For many long years, he had a secret wish tucked deep inside his heart: he had no child to carry on his noble work. Even though he had grown very old, he never stopped trusting Allah! One blessed day, he walked into the prayer room (Mihrab) of young Maryam (A.S) and saw fresh, sweet fruits lying beside her even when they were out of season. He smiled and asked, “O Maryam, where did this come from?” She replied peacefully, “It is from Allah — indeed, Allah gives to whom He wills without measure!” Hearing those hopeful words, Zakariyya’s heart lit up like a bright lantern! Where did he run immediately to ask Allah for the impossible? Straight to the prayer mat! As he stood sincerely inside the Mihrab offering his Salah, angels called out to him with the happiest surprise of his life: “Allah gives you good tidings of Yahya — a righteous Prophet!” (Surah Aal-e-Imran 3:37–39). Isn’t that amazing? When you stand in Salah, even your biggest dreams are heard by Allah!",
          ur: "حضرت زکریاؑ ایک نہایت شفیق اور نیک دل نبی تھے جو عبادت گاہ میں اللہ کے دین کی خدمت کرتے تھے۔ برسوں سے اُن کے دل میں ایک پیاری سی خواہش تھی کہ اُن کے ہاں کوئی نیک بیٹا ہو جو اُن کے بعد نیکی کا کام جاری رکھے۔ عمر بہت بڑھ چکی تھی، مگر اُن کا اللہ پر بھروسہ جوان تھا! ایک مبارک دن وہ حضرت مریمؑ کے حجرے (محراب) میں تشریف لائے تو وہاں بے موسم کے تازہ اور میٹھے پھل دیکھے۔ مسکرا کر پوچھا: ’’اے مریم، یہ کہاں سے آئے؟‘‘ اُنہوں نے بڑے اطمینان سے جواب دیا: ’’یہ اللہ کی طرف سے ہیں — بے شک اللہ جسے چاہے بے حساب عطا فرماتا ہے!‘‘ یہ سنتے ہی حضرت زکریاؑ کا دل امید کے چراغ کی طرح روشن ہو گیا! وہ فوراً اپنی بڑی خواہش لے کر کہاں گئے؟ سیدھا نماز کی جگہ پر! ابھی وہ محراب میں کھڑے ہو کر نماز پڑھ ہی رہے تھے کہ فرشتوں نے خوشخبری سنا دی: ’’اللہ تمہیں ایک نیک بیٹے یحییٰ کی خوشخبری دیتا ہے!‘‘ (سورۃ آل عمران ٣:٣٧–٣٩)۔ سبحان اللہ! جب ہم نماز میں کھڑے ہوتے ہیں تو اللہ ہمارے دل کی سب سے بڑی دعا بھی فوراً سن لیتا ہے!",
        },
      },
      {
        t: "ayah",
        ar: "فَنَادَتْهُ الْمَلَائِكَةُ وَهُوَ قَائِمٌ يُصَلِّي فِي الْمِحْرَابِ",
        ref: { en: "Surah Aal-e-Imran 3:39", ur: "سورۃ آل عمران ٣:٣٩" },
        text: {
          en: "“So the angels called him while he was standing in prayer in the chamber (Mihrab)…”",
          ur: "’’پھر فرشتوں نے اُنہیں آواز دی جب وہ محراب میں کھڑے نماز پڑھ رہے تھے…‘‘",
        },
      },
      {
        t: "table",
        head: [
          { en: "Prophet", ur: "نبی کا نام" },
          { en: "Happy Lesson for My Heart", ur: "میرے دل کے لیے خوبصورت سبق" },
        ],
        rows: [
          [
            { en: "Prophet Ibrahim (A.S)", ur: "حضرت ابراہیمؑ" },
            { en: "Prayed that his children and future Ummah (US!) would love Salah.", ur: "دعا فرمائی کہ اُن کی اولاد اور آنے والی نسل (ہم سب!) نمازی بنیں۔" },
          ],
          [
            { en: "Prophet Zakariyya (A.S)", ur: "حضرت زکریاؑ" },
            { en: "Never gave up hope — his greatest wish was answered while standing in prayer!", ur: "کبھی مایوس نہ ہوئے — اُن کی سب سے بڑی دعا نماز میں قبول ہوئی!" },
          ],
          [
            { en: "Prophet Isma‘il (A.S)", ur: "حضرت اسماعیلؑ" },
            { en: "The Quran praises him for kindly reminding his whole family to pray (Maryam 19:55).", ur: "قرآن نے اُن کی تعریف کی کہ وہ اپنے پورے گھر والوں کو محبت سے نماز کی تلقین کرتے تھے۔" },
          ],
        ],
      },
      {
        t: "apply",
        items: [
          {
            en: "Think of one happy wish (good marks, health for your parents, a kind friend) and ask Allah for it right after your next prayer!",
            ur: "اپنی کوئی ایک پیاری خواہش سوچو (اچھے نمبر، والدین کی صحت، اچھا دوست) اور اگلی نماز کے بعد اللہ سے دعا مانگو!",
          },
          {
            en: "Smile like a Prophet’s follower today: remind one sibling or family member gently when prayer time comes.",
            ur: "آج محبت سے کسی بہن بھائی یا گھر والے کو نماز کے وقت پیار سے یاد دلاؤ۔",
          },
        ],
      },
    ],
  },

  /* ===================== 5.5 — PROPHET MUHAMMAD ﷺ (Page 1 of 2) ===================== */
  {
    kind: "content",
    topic: "5.5",
    title: {
      en: "5.5 Prophet Muhammad ﷺ — The Joy of His Eyes (Page 1 of 2)",
      ur: "٥.٥ پیارے نبی کریم ﷺ — نماز آنکھوں کی ٹھنڈک (صفحہ ١ از ٢)",
    },
    blocks: [
      { t: "h", text: { en: "When Salah Felt Like a Warm Hug", ur: "جب نماز سب سے بڑا آرام اور خوشی بن جاتی تھی" } },
      {
        t: "img",
        src: dawnMadinah,
        side: "left",
        alt: {
          en: "Serene glowing dawn over the Prophet’s blessed city of Madinah",
          ur: "مدینہ منورہ میں فجر کی پُرسکون اور نورانی صبح",
        },
      },
      {
        t: "p",
        text: {
          en: "What makes your eyes sparkle with happiness? Opening a shiny gift? Winning a match? Going on a family trip? Now listen to what made our beloved Prophet Muhammad’s ﷺ eyes sparkle with pure joy more than anything else on earth: SALAH!",
          ur: "تمہاری آنکھوں میں کس بات سے چمک آتی ہے؟ نیا تحفہ ملنے پر؟ میچ جیتنے پر؟ یا گھر والوں کے ساتھ سیر پر؟ اب سنو ہمارے پیارے نبی حضرت محمد ﷺ کی آنکھوں کو دنیا میں سب سے زیادہ خوشی اور ٹھنڈک کس چیز سے ملتی تھی: صرف اور صرف نماز سے!",
        },
      },
      {
        t: "story",
        title: {
          en: "Story 1 · “O Bilal, Give Us Comfort Through Salah!”",
          ur: "کہانی ١ · ’’اے بلالؓ! نماز کے ذریعے ہمیں آرام پہنچاؤ!‘‘",
        },
        text: {
          en: "The Prophet Muhammad ﷺ carried the care of thousands of people on his shoulders. He solved arguments, visited the sick, taught children, answered travellers’ questions, and comforted grieving families from dawn until night! Some days were exhausting and heavy. Did he ever sigh and say, “Oh no, prayer time again — let me rest first”? NEVER! Instead, whenever a hard problem worried his blessed heart or he felt tired after a long day, he would smile warmly towards his beloved Mu’adhdhin, Bilal (R.A), and say the sweetest sentence: “Ya Bilal, arihna bis-salah!” — “O Bilal! Call the Adhan and give us comfort and rest through Salah!” (Sunan Abi Dawud 4985). He loved prayer so deeply that he also said: “The coolness (joy) of my eyes has been placed in Salah.” (Sunan an-Nasa’i 3940). For our Prophet ﷺ, prayer was not a boring chore — it was like coming home to a cool breeze on a hot summer afternoon!",
          ur: "نبی کریم ﷺ صبح سے شام تک پوری امت کے کام، بیماروں کی عیادت، مسافروں کے مسائل، بچوں کی تربیت اور گھر والوں کی خدمت میں مصروف رہتے تھے۔ کئی دن بہت تھکا دینے والے ہوتے تھے۔ کیا آپ ﷺ نے کبھی کہا: ’’ارے پھر نماز کا وقت ہو گیا، پہلے آرام کر لوں‘‘؟ ہرگز نہیں! بلکہ جب بھی کوئی مشکل معاملہ درپیش ہوتا یا دن بھر کی تھکن ہوتی تو آپ ﷺ اپنے پیارے مؤذن حضرت بلالؓ کی طرف مسکرا کر دیکھتے اور بڑے پیار سے فرماتے: ’’اے بلالؓ! اقامت کہو اور نماز کے ذریعے ہمارے دل کو آرام اور سکون پہنچاؤ!‘‘ (سنن ابی داؤد ٤٩٨٥)۔ آپ ﷺ نے تو یہاں تک فرمایا: ’’میری آنکھوں کی ٹھنڈک نماز میں رکھی گئی ہے۔‘‘ (سنن النسائی ٣٩٤٠)۔ ہمارے پیارے نبی ﷺ کے لیے نماز کوئی بوجھ نہیں بلکہ تپتی گرمی میں ٹھنڈی ہوا کے جھونکے کی طرح سب سے بڑا آرام تھی!",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sunan an-Nasa’i 3940; Sunan Abi Dawud 4985", ur: "سنن النسائی ٣٩٤٠؛ سنن ابی داؤد ٤٩٨٥" },
        text: {
          en: "“The comfort and joy of my eyes has been placed in Salah.” — “O Bilal, establish the prayer and bring us rest through it!”",
          ur: "’’میری آنکھوں کی ٹھنڈک نماز میں رکھی گئی ہے۔‘‘ — ’’اے بلالؓ! نماز کے ذریعے ہمیں آرام پہنچاؤ!‘‘",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Next time you feel angry, stressed about a test, or tired, copy the Prophet’s ﷺ secret: make wudu, pray 2 calm rak‘ahs, and feel your heart cool down!",
            ur: "اگلی بار جب غصہ آئے، امتحان کی ٹینشن ہو یا تھکن محسوس ہو تو نبی ﷺ کا یہ خوبصورت نسخہ آزماؤ: وضو کر کے 2 سکون بھری رکعتیں پڑھو اور دل کی ٹھنڈک محسوس کرو!",
          },
        ],
      },
    ],
  },

  /* ===================== 5.5 — PROPHET MUHAMMAD ﷺ (Page 2 of 2) ===================== */
  {
    kind: "content",
    topic: "5.5",
    title: {
      en: "5.5 Prophet Muhammad ﷺ — The Joy of His Eyes (Page 2 of 2)",
      ur: "٥.٥ پیارے نبی کریم ﷺ — نماز آنکھوں کی ٹھنڈک (صفحہ ٢ از ٢)",
    },
    blocks: [
      {
        t: "story",
        title: {
          en: "Story 2 · The Most Loving Grandfather in the Masjid!",
          ur: "کہانی ٢ · مسجد میں بچوں پر نرمی اور محبت کا سب سے پیارا منظر!",
        },
        text: {
          en: "Do you think a masjid has to be scary and grumpy for children? Listen to what actually happened in the Prophet’s ﷺ very own masjid in Madinah! One day, the Prophet ﷺ stood up to lead the companions in Salah while carrying his little granddaughter Umamah bint Zaynab (R.A) right on his shoulder! When he bowed in Ruku, he gently set her down on the soft ground; and when he rose back up, he lovingly lifted her back up onto his shoulder — all without breaking the calm beauty of his prayer! (Sahih al-Bukhari 516). Another time, while the Prophet ﷺ was in Sujud, his tiny grandson Hasan or Husain (R.A) happily climbed right onto his blessed back as if playing horsey! Did the Prophet ﷺ push him off or scold him? No! He stayed in Sujud longer than usual until the little boy got down on his own! After salam, when the companions asked curiously, “O Messenger of Allah, your prostration was so long today!” he smiled warmly and explained, “My little son climbed on my back, and I disliked rushing him until he finished playing!” (Sunan an-Nasa’i 1141). How joyful and full of mercy was our Prophet’s ﷺ Salah!",
          ur: "کیا تمہیں لگتا ہے کہ مسجد میں بچوں کے لیے صرف غصہ اور ڈانٹ ہونی چاہیے؟ سنو مدینہ منورہ میں نبی کریم ﷺ کی اپنی مسجد میں کیا ہوتا تھا! ایک دن نبی کریم ﷺ نماز پڑھانے کے لیے کھڑے ہوئے تو آپ ﷺ کی چھوٹی نواسی حضرت امامہ بنت زینبؓ آپ ﷺ کے کندھے پر سوار تھیں! جب آپ ﷺ سجدے میں جاتے تو اُنہیں نرمی سے زمین پر بٹھا دیتے، اور جب کھڑے ہوتے تو دوبارہ محبت سے کندھے پر اٹھا لیتے! (صحیح البخاری ٥١٦)۔ ایک اور دن جب آپ ﷺ سجدے میں تھے تو آپ ﷺ کے ننھے نواسے (حسنؓ یا حسینؓ) خوشی سے آپ ﷺ کی مبارک پشت پر سوار ہو گئے! کیا نبی کریم ﷺ نے اُنہیں ہٹایا یا ڈانٹا؟ ہرگز نہیں! آپ ﷺ نے اپنا سجدہ اتنا لمبا کر دیا کہ بچہ خود اپنی مرضی سے اُتر گیا! سلام کے بعد صحابہؓ نے حیران ہو کر پوچھا: ’’یا رسول اللہ! آج سجدہ بہت لمبا تھا؟‘‘ آپ ﷺ نے مسکرا کر فرمایا: ’’میرا بیٹا میری کمر پر چڑھ گیا تھا، مجھے اچھا نہ لگا کہ میں جلدی کر کے اُس کا کھیل توڑ دوں!‘‘ (سنن النسائی ١١٤١)۔ سبحان اللہ! کتنی پیاری اور بچوں کے دل جیت لینے والی تھی ہمارے نبی ﷺ کی نماز!",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 516; Sunan an-Nasa’i 1141", ur: "صحیح البخاری ٥١٦؛ سنن النسائی ١١٤١" },
        text: {
          en: "“The Messenger of Allah ﷺ used to pray while carrying Umamah… when he prostrated he put her down, and when he stood up he carried her.”",
          ur: "’’رسول اللہ ﷺ امامہؓ کو اٹھائے ہوئے نماز پڑھاتے تھے… جب سجدہ فرماتے تو اُنہیں اتار دیتے اور کھڑے ہوتے تو اٹھا لیتے۔‘‘",
        },
      },
      {
        t: "table",
        head: [
          { en: "What the Prophet ﷺ Did", ur: "نبی کریم ﷺ کا خوبصورت عمل" },
          { en: "Why This Makes Me Smile", ur: "مجھے یہ بات کیوں اچھی لگی" },
        ],
        rows: [
          [
            { en: "Called Salah the joy and rest of his eyes.", ur: "نماز کو اپنی آنکھوں کی ٹھنڈک اور آرام قرار دیا۔" },
            { en: "Prayer is meant to bring calm and happiness, never fear or stress!", ur: "نماز دل کا سکون اور خوشی ہے، بوجھ یا ڈر نہیں!" },
          ],
          [
            { en: "Welcomed little grandchildren with love during prayer.", ur: "نماز میں چھوٹے بچوں سے بے حد محبت اور نرمی فرمائی۔" },
            { en: "Allah and His Messenger ﷺ truly love seeing young children on the prayer mat!", ur: "اللہ اور اُس کے رسول ﷺ کو جائے نماز پر بچے بے حد پیارے لگتے ہیں!" },
          ],
        ],
      },
      {
        t: "apply",
        items: [
          {
            en: "Send Durood upon our loving Prophet ﷺ right now and smile as you make wudu for your next prayer!",
            ur: "ابھی اپنے شفیق نبی ﷺ پر درود بھیجو اور مسکراتے ہوئے اگلی نماز کے لیے وضو کرو!",
          },
          {
            en: "If a younger brother or sister giggles nearby while you pray, stay gentle and kind just like the Prophet ﷺ.",
            ur: "اگر تمہارے نماز پڑھتے وقت چھوٹا بہن بھائی پاس آ جائے تو نبی ﷺ کی سنت کے مطابق غصہ نہیں، نرمی دکھاؤ۔",
          },
        ],
      },
    ],
  },

  /* ===================== 5.6 — BRAVE SAHABA (Page 1 of 2) ===================== */
  {
    kind: "content",
    topic: "5.6",
    title: {
      en: "5.6 Brave Sahaba Who Never Missed a Prayer (Page 1 of 2)",
      ur: "٥.٦ بہادر صحابہ کرامؓ اور نماز سے عشق (صفحہ ١ از ٢)",
    },
    blocks: [
      { t: "h", text: { en: "True Heroes Stand Strong in Prayer", ur: "اصل بہادر لوگ نماز میں مضبوطی سے کھڑے ہوتے ہیں" } },
      {
        t: "img",
        src: architecture,
        side: "right",
        alt: {
          en: "Strong historic arches reflecting courage, devotion and serenity",
          ur: "ہمت، استقامت اور سکون کی علامت تاریخی اسلامی محرابیں",
        },
      },
      {
        t: "p",
        text: {
          en: "Today’s superhero movies show characters who fly or lift heavy cars — but the REAL heroes of history were the Sahaba (companions of the Prophet ﷺ)! Their greatest superpower was their love for Allah and their unbreakable Salah. Not even darkness, tiredness, or danger could pull them away from talking to Allah!",
          ur: "آج کے کارٹونز اور فلموں میں ہیرو اُڑتے یا طاقت دکھاتے نظر آتے ہیں — لیکن تاریخ کے اصلی سپر ہیرو صحابہ کرامؓ تھے! اُن کی سب سے بڑی طاقت اللہ سے محبت اور اُن کی پکی نماز تھی۔ اندھیرا، تھکن یا بڑا سے بڑا خطرہ بھی اُنہیں اللہ سے بات کرنے سے نہیں روک سکتا تھا!",
        },
      },
      {
        t: "story",
        title: {
          en: "Story 1 · Abbad ibn Bishr (R.A) — Standing Under the Quiet Stars",
          ur: "کہانی ١ · حضرت عباد بن بشرؓ — تلاوت کی ایسی مٹھاس جو دنیا بھلا دے!",
        },
        text: {
          en: "One quiet, breezy night after a long journey, the Prophet ﷺ asked two faithful companions — Ammar ibn Yasir (R.A) and Abbad ibn Bishr (R.A) — to guard the camp while the others slept. They agreed happily: “You take the first watch, Ammar, and rest — I will stand guard first!” Now, how did Abbad spend his quiet watch? Not bored, not complaining! He stood straight on the rocky hillside under the shining stars and began praying Salah, reciting Surah Al-Kahf in a soft, sweet voice! Suddenly an enemy scout crept close in the shadows and shot an arrow that hit Abbad’s arm. Imagine that shock! Any ordinary person would scream and run! Instead, Abbad calmly pulled the arrow out with one hand and kept reading Surah Al-Kahf without missing a beat. A second arrow came — and a third! Finally he ended his prayer with salam, woke his friend, and when Ammar gasped in shock asking why he hadn’t woken him earlier, Abbad smiled and said the most unforgettable words: “I was reciting a surah of the Quran so sweet that I did not want to cut it short!” (Sunan Abi Dawud 198). That is how deeply our heroes tasted the sweetness of Salah!",
          ur: "ایک طویل سفر کے بعد رات کو نبی کریم ﷺ نے دو بہادر صحابہ — حضرت عمار بن یاسرؓ اور حضرت عباد بن بشرؓ — کو پہرے پر مقرر فرمایا۔ حضرت عبادؓ نے مسکرا کر کہا: ’’عمار، تم پہلے آرام کر لو، میں پہلا پہرہ دیتا ہوں!‘‘ اب دیکھو حضرت عبادؓ نے اپنا وقت کیسے گزارا؟ نہ بور ہوئے، نہ شکوہ کیا — بلکہ چمکتے ستاروں کے نیچے نماز میں کھڑے ہو گئے اور نہایت میٹھی آواز میں سورۃ الکہف کی تلاوت شروع کر دی! اچانک اندھیرے سے ایک دشمن نے تیر چلایا جو اُن کے جسم میں لگا۔ سوچو عام انسان ہوتا تو چیخ کر بھاگ جاتا! مگر حضرت عبادؓ نے سکون سے تیر نکالا اور نماز نہ توڑی۔ دوسرا تیر آیا، پھر تیسرا — تب بھی وہ محبت سے تلاوت جاری رکھے رہے! آخر سلام پھیر کر حضرت عمارؓ کو جگایا۔ حضرت عمارؓ گھبرا کر بولے: ’’مجھے پہلے کیوں نہ جگایا؟‘‘ حضرت عبادؓ نے مسکرا کر جواب دیا: ’’میں ایک ایسی پیاری سورۃ پڑھ رہا تھا جسے میں بیچ میں توڑنا نہیں چاہتا تھا!‘‘ (سنن ابی داؤد ١٩٨)۔ سبحان اللہ! ہمارے صحابہؓ کو نماز میں ایسی مٹھاس ملتی تھی!",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sunan Abi Dawud 198 (Hasan / classical Sirah account)", ur: "سنن ابی داؤد ١٩٨" },
        text: {
          en: "“I was reciting a surah, and I disliked cutting it short!” — Abbad ibn Bishr (R.A) choosing sweetness with Allah over every distraction.",
          ur: "’’میں ایک سورۃ پڑھ رہا تھا اور میرا دل نہ چاہا کہ اسے درمیان میں چھوڑ دوں!‘‘ — حضرت عباد بن بشرؓ کا نماز سے لازوال عشق۔",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Think like a brave Sahabi today: if a doorbell, notification, or game calls you away, don’t let small distractions cut short your 4 minutes with Allah!",
            ur: "آج بہادر صحابیؓ کی طرح سوچو: چھوٹی باتوں یا موبائل کی گھنٹی کی وجہ سے اللہ کے ساتھ اپنے 4 منٹ مت خراب کرو!",
          },
        ],
      },
    ],
  },

  /* ===================== 5.6 — BRAVE SAHABA (Page 2 of 2) ===================== */
  {
    kind: "content",
    topic: "5.6",
    title: {
      en: "5.6 Brave Sahaba Who Never Missed a Prayer (Page 2 of 2)",
      ur: "٥.٦ بہادر صحابہ کرامؓ اور نماز سے عشق (صفحہ ٢ از ٢)",
    },
    blocks: [
      {
        t: "story",
        title: {
          en: "Story 2 · Abu Bakr (R.A) & Umar (R.A) — Soft Tears & Strong Hearts!",
          ur: "کہانی ٢ · حضرت ابوبکرؓ اور حضرت عمرؓ — نرم دل اور مضبوط ایمان!",
        },
        text: {
          en: "When our beloved Prophet ﷺ grew very ill during his final days, he looked for the one companion whose heart was closest to prayer to lead the entire community in Salah. He said with complete trust: “Tell Abu Bakr to lead the people in prayer!” Now Aishah (R.A) knew her father Abu Bakr (R.A) had such a soft, loving heart that whenever he stood in Salah to recite the Quran, happy and humble tears poured down his cheeks! (Sahih al-Bukhari 682). Still, Abu Bakr (R.A) obeyed bravely and led Salah with beauty and gentleness. And years later, when Umar ibn al-Khattab (R.A) was gravely wounded right while leading Fajr prayer in the masjid, the very first thing he asked when he opened his eyes was NOT “Catch the attacker!” or “Where is my medicine?” He whispered with all his strength: “Have the people prayed Fajr yet?” When told they had, he smiled with peace and gave his famous golden reminder: “Indeed, there is no share in Islam for the one who abandons the prayer!” — and then, still weakened, he offered his Fajr prayer right away! (Muwatta Malik / classical report). Our greatest leaders never saw Salah as optional — they saw it as their heartbeat!",
          ur: "جب نبی کریم ﷺ آخری دنوں میں شدید بیمار ہوئے تو آپ ﷺ نے امت کی امامت کے لیے اُس صحابی کو چنا جن کا دل نماز سے سب سے زیادہ جڑا ہوا تھا۔ فرمایا: ’’ابوبکرؓ سے کہو کہ لوگوں کو نماز پڑھائیں!‘‘ حضرت عائشہؓ جانتی تھیں کہ اُن کے والد حضرت ابوبکرؓ اتنے نرم دل ہیں کہ نماز میں قرآن پڑھتے ہوئے محبت اور خشیت کے آنسو نہیں رکتے تھے! (صحیح البخاری ٦٨٢)۔ پھر بھی حضرت ابوبکرؓ نے نہایت ادب اور عاجزی سے نماز پڑھائی۔ اور برسوں بعد جب حضرت عمر فاروقؓ کو مسجد میں فجر کی نماز پڑھاتے ہوئے شدید زخمی کیا گیا، تو آنکھ کھولتے ہی اُن کا پہلا سوال یہ نہیں تھا کہ ’’حملہ آور کون تھا؟‘‘ یا ’’میرا علاج کرو!‘‘ بلکہ اُنہوں نے پوچھا: ’’کیا لوگوں نے فجر کی نماز پڑھ لی؟‘‘ جب ہاں سنا تو سکون سے مسکرائے اور وہ سنہری بات فرمائی جو آج بھی تاریخ میں زندہ ہے: ’’اسلام میں اُس شخص کا کوئی حصہ نہیں جو نماز چھوڑ دے!‘‘ اور پھر اسی حالت میں فوراً اپنی فجر کی نماز ادا کی! ہمارے عظیم صحابہؓ نماز کو صرف عادت نہیں بلکہ اپنے دل کی دھڑکن سمجھتے تھے!",
        },
      },
      {
        t: "table",
        head: [
          { en: "Companion", ur: "صحابیؓ" },
          { en: "Superpower in Salah", ur: "نماز میں اُن کی خاص خوبصورتی" },
        ],
        rows: [
          [
            { en: "Abbad ibn Bishr (R.A)", ur: "حضرت عباد بن بشرؓ" },
            { en: "Loved reciting Quran in Salah so much that nothing could interrupt him.", ur: "نماز میں قرآن کی تلاوت سے ایسا عشق کہ کوئی رکاوٹ توجہ نہ توڑ سکی۔" },
          ],
          [
            { en: "Abu Bakr as-Siddiq (R.A)", ur: "حضرت ابوبکر صدیقؓ" },
            { en: "Stood with a soft, loving heart full of humility and tender tears.", ur: "نرم دل، عاجزی اور محبت بھرے آنسوؤں کے ساتھ اللہ کے سامنے کھڑے ہوتے۔" },
          ],
          [
            { en: "Umar ibn al-Khattab (R.A)", ur: "حضرت عمر فاروقؓ" },
            { en: "Protected his Fajr prayer even on the hardest morning of his life!", ur: "اپنی زندگی کی سب سے مشکل صبح بھی فجر کی نماز کی فکر سب سے پہلے کی!" },
          ],
        ],
      },
      {
        t: "apply",
        items: [
          {
            en: "Which Sahabi’s courage inspires you the most today? Whisper one short Surah slowly in your next prayer with all your heart!",
            ur: "آج کس صحابیؓ کی بہادری نے تمہیں سب سے زیادہ متاثر کیا؟ اپنی اگلی نماز میں ایک چھوٹی سورۃ نہایت پیار اور اطمینان سے پڑھو!",
          },
          {
            en: "Tell your parents this brave story of Abbad (R.A) or Umar (R.A) at dinner tonight!",
            ur: "آج رات کھانے پر والدین کو حضرت عبادؓ یا حضرت عمرؓ کا یہ ایمان افروز واقعہ سناؤ!",
          },
        ],
      },
    ],
  },

  /* ===================== 5.7 — BILAL & BLESSED WOMEN (Page 1 of 2) ===================== */
  {
    kind: "content",
    topic: "5.7",
    title: {
      en: "5.7 Bilal (R.A) & Blessed Women — Steps to Jannah (Page 1 of 2)",
      ur: "٥.٧ حضرت بلالؓ اور صالح خواتین کی نمازیں (صفحہ ١ از ٢)",
    },
    blocks: [
      { t: "h", text: { en: "Small Faithful Habits That Open the Doors of Jannah", ur: "وہ چھوٹی پیاری عادتیں جو جنت کا راستہ روشن کرتی ہیں" } },
      {
        t: "img",
        src: familySalam,
        side: "left",
        alt: {
          en: "Warm family moments of respect, joy and devotion at home",
          ur: "گھر میں محبت، ادب اور عبادت کا پُرسکون ماحول",
        },
      },
      {
        t: "p",
        text: {
          en: "Do you want to know a thrilling secret? You do NOT need to be famous, rich, or grown-up to make Allah thrilled with your Salah! Sometimes a simple, cheerful habit done with pure love opens the gates of Jannah right in front of you — just like it did for Bilal (R.A)!",
          ur: "کیا تم ایک خوش کر دینے والا راز سننا چاہتے ہو؟ اللہ کو خوش کرنے کے لیے مشہور، امیر یا بڑا ہونا ضروری نہیں! کبھی ایک سادہ اور پیاری عادت دل کی سچی محبت سے کرنے پر جنت کے دروازے کھل جاتے ہیں — بالکل جیسے حضرت بلالؓ کے لیے ہوا!",
        },
      },
      {
        t: "story",
        title: {
          en: "Story 1 · Bilal (R.A) — Whose Footsteps Were Heard in Jannah!",
          ur: "کہانی ١ · حضرت بلالؓ — جن کے قدموں کی آہٹ جنت میں سنی گئی!",
        },
        text: {
          en: "One joyful morning after Fajr prayer, our beloved Prophet Muhammad ﷺ turned to Bilal (R.A) with a glowing smile on his face and asked an astonishing question: “O Bilal! Tell me the most hopeful good deed you have done in Islam — because last night I heard the sound of your sandals walking right ahead of me in Paradise!” Wait — imagine hearing the Prophet ﷺ tell YOU that your footsteps are already echoing inside Jannah! Bilal’s heart must have leapt ten feet in the air with happiness! Did Bilal list huge armies or mountains of gold? No! He answered humbly: “O Messenger of Allah, I do not do anything extraordinary — only this: whenever I make wudu, by day or by night, I happily pray whatever Allah has written for me right after it (two light rak‘ahs of Tahiyyatul-Wudu)!” (Sahih al-Bukhari 1149; Sahih Muslim 2458). Think how excited a child can feel reading that! Two tiny extra minutes after wudu — done with love and consistency — carried Bilal’s blessed footsteps all the way into Jannah!",
          ur: "ایک خوشگوار صبح فجر کی نماز کے بعد پیارے نبی کریم ﷺ حضرت بلالؓ کی طرف مسکراتے ہوئے متوجہ ہوئے اور ایک حیرت انگیز سوال پوچھا: ’’اے بلالؓ! مجھے اپنا سب سے امید افزا نیک عمل بتاؤ — کیونکہ میں نے جنت میں اپنے آگے تمہارے جوتوں کی آہٹ سنی ہے!‘‘ ذرا سوچو اگر نبی کریم ﷺ تم سے ایسا فرمائیں تو دل خوشی سے کتنا جھوم اٹھے! کیا حضرت بلالؓ نے سونے کے پہاڑ گنوائے؟ ہرگز نہیں! اُنہوں نے بڑی عاجزی سے عرض کیا: ’’یا رسول اللہ! میرا کوئی بہت بڑا عمل نہیں — بس اتنی سی بات ہے کہ دن ہو یا رات، جب بھی میں وضو کرتا ہوں تو خوشی سے اُس کے بعد نفل نماز (دو ہلکی رکعتیں تحیۃ الوضو) ضرور پڑھتا ہوں!‘‘ (صحیح البخاری ١١٤٩؛ صحیح مسلم ٢٤٥٨)۔ سبحان اللہ! وضو کے بعد صرف دو تین منٹ کی یہ پیاری عادت حضرت بلالؓ کو جنت کی خوشخبری دلا گئی!",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 1149; Sahih Muslim 2458", ur: "صحیح البخاری ١١٤٩؛ صحیح مسلم ٢٤٥٨" },
        text: {
          en: "“O Bilal, tell me about the most hopeful deed you have done, for I heard the sound of your footsteps ahead of me in Paradise!”",
          ur: "’’اے بلالؓ! اپنا سب سے زیادہ امید والا عمل بتاؤ، کیونکہ میں نے جنت میں اپنے آگے تمہارے قدموں کی آواز سنی ہے!‘‘",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Try the Bilal Challenge once this week! Right after making wudu with a smile, pray 2 joyful rak‘ahs of Tahiyyatul-Wudu and feel like a Jannah traveller!",
            ur: "اِس ہفتے ایک بار ’’حضرت بلالؓ چیلنج‘‘ پورا کرو: مسکراتے ہوئے وضو کرو اور فوراً 2 پیاری رکعتیں تحیۃ الوضو پڑھ کر جنت کے مسافر بن جاؤ!",
          },
        ],
      },
    ],
  },

  /* ===================== 5.7 — BILAL & BLESSED WOMEN (Page 2 of 2) ===================== */
  {
    kind: "content",
    topic: "5.7",
    title: {
      en: "5.7 Bilal (R.A) & Blessed Women — Steps to Jannah (Page 2 of 2)",
      ur: "٥.٧ حضرت بلالؓ اور صالح خواتین کی نمازیں (صفحہ ٢ از ٢)",
    },
    blocks: [
      {
        t: "story",
        title: {
          en: "Story 2 · Fatimah (R.A) & Asma (R.A) — Powering Up Through Prayer!",
          ur: "کہانی ٢ · حضرت فاطمہؓ اور حضرت اسماءؓ — نماز اور تسبیح کی طاقت!",
        },
        text: {
          en: "Our beloved Prophet’s ﷺ daughter, Fatimah (R.A), worked so hard grinding flour and taking care of her home that her hands grew tired and blistered. One day she and Ali (R.A) went to ask the Prophet ﷺ if they might have a helper. Instead of just giving something temporary, the Prophet ﷺ gave his beloved daughter a secret gift BETTER than any servant! He sat kindly beside them and smiled: “Shall I teach you something better than what you asked for? When you go to bed, say Subhanallah 33 times, Alhamdulillah 33 times, and Allahu Akbar 34 times!” (Sahih al-Bukhari 5361). Fatimah (R.A) loved Salah and this joyful Tasbih-e-Fatimah so much that every day after every single prayer, she celebrated Allah’s praise with glowing energy! Meanwhile, her brave friend Asma bint Abi Bakr (R.A) — the daughter of Abu Bakr (R.A) who climbed mountains carrying food during the Hijrah — stood peacefully in long, calm prayers whenever her heart needed strength and courage. Notice the joyful secret: girls and boys, mothers and fathers — ALL grow strong, bright, and brave through Salah and Dhikr!",
          ur: "پیارے نبی کریم ﷺ کی لاڈلی بیٹی حضرت فاطمہؓ گھر کا سارا کام خود کرتیں اور چکی پیستے پیستے اُن کے مبارک ہاتھوں میں چھالے پڑ جاتے تھے۔ ایک دن آپؓ نے نبی ﷺ سے مدد کے لیے خادم کی درخواست کی۔ نبی کریم ﷺ نے اپنی پیاری بیٹی کو ایسا خزانہ عطا فرمایا جو کسی خادم سے کہیں بہتر تھا! آپ ﷺ نے محبت سے پاس بیٹھ کر فرمایا: ’’کیا میں تمہیں وہ چیز نہ سکھا دوں جو مانگنے سے بہتر ہے؟ سونے سے پہلے 33 بار سبحان اللہ، 33 بار الحمد للہ اور 34 بار اللہ اکبر پڑھ لیا کرو!‘‘ (صحیح البخاری ٥٣٦١)۔ حضرت فاطمہؓ نماز کے بعد بھی یہی خوبصورت تسبیح شوق سے پڑھتیں اور تازہ دم ہو جاتیں! اسی طرح حضرت ابوبکرؓ کی بہادر بیٹی حضرت اسماءؓ جب بھی ہمت اور سکون چاہتیں تو دیر تک محبت اور اطمینان سے نماز میں کھڑی رہتیں۔ پیارا سبق یہ ہے: لڑکے ہوں یا لڑکیاں، بیٹیاں ہوں یا بیٹے — سب کے دل نماز اور ذکر سے مضبوط اور روشن ہو جاتے ہیں!",
        },
      },
      {
        t: "table",
        head: [
          { en: "Tasbih-e-Fatimah Phrase", ur: "تسبیحِ فاطمہؓ کا کلمہ" },
          { en: "How Many Times", ur: "کتنی بار" },
          { en: "Sweet Meaning", ur: "خوبصورت مطلب" },
        ],
        rows: [
          [{ en: "Subhanallah (سبحان اللہ)", ur: "سبحان اللہ" }, { en: "33 times", ur: "٣٣ بار" }, { en: "Allah is completely pure and perfect!", ur: "اللہ ہر عیب سے پاک ہے!" }],
          [{ en: "Alhamdulillah (الحمد للہ)", ur: "الحمد للہ" }, { en: "33 times", ur: "٣٣ بار" }, { en: "All praise and thanks belong to Allah!", ur: "تمام تعریفیں اور شکر اللہ کے لیے ہیں!" }],
          [{ en: "Allahu Akbar (اللہ اکبر)", ur: "اللہ اکبر" }, { en: "34 times", ur: "٣٤ بار" }, { en: "Allah is greater than every worry!", ur: "اللہ ہر مشکل اور پریشانی سے بڑا ہے!" }],
        ],
      },
      {
        t: "apply",
        items: [
          {
            en: "Count Tasbih-e-Fatimah on your right fingers right after your next prayer — it takes less than 60 seconds and fills your day with energy!",
            ur: "اگلی نماز کے بعد دائیں ہاتھ کی انگلیوں پر تسبیحِ فاطمہؓ پڑھو — صرف 1 منٹ لگتا ہے اور دل خوشی اور طاقت سے بھر جاتا ہے!",
          },
          {
            en: "Teach Tasbih-e-Fatimah to someone younger in your family tonight before sleep!",
            ur: "آج رات سونے سے پہلے گھر کے کسی چھوٹے بچے کو تسبیحِ فاطمہؓ سکھاؤ!",
          },
        ],
      },
    ],
  },

  /* ===================== 5.8 — GREAT IMAMS (Page 1 of 2) ===================== */
  {
    kind: "content",
    topic: "5.8",
    title: {
      en: "5.8 Great Imams — Finding Sweetness in Every Rak‘ah (Page 1 of 2)",
      ur: "٥.٨ ائمہ کرامؒ — ہر رکعت کی مٹھاس (صفحہ ١ از ٢)",
    },
    blocks: [
      { t: "h", text: { en: "Brilliant Minds Powered by Salah", ur: "دنیا کے ذہین ترین علماء کا راز: نماز!" } },
      {
        t: "img",
        src: quran,
        side: "right",
        alt: {
          en: "An illuminated open Quran representing wisdom and joyful worship",
          ur: "علم، حکمت اور محبت بھری عبادت کی علامت کھلا ہوا قرآن مجید",
        },
      },
      {
        t: "p",
        text: {
          en: "Do you want to be smart, focused, and successful in school just like the greatest Muslim scholars in history? Here is a wonderful secret shared by Imam Abu Hanifah, Imam Ash-Shafi‘i, Imam Malik, Imam Ahmad, and Imam Al-Bukhari (may Allah have mercy on them all): every single one of them treated Salah as the BEST fuel for their heart AND their brain!",
          ur: "کیا تم تاریخ کے عظیم مسلمان علماء کی طرح ذہین، کامیاب اور پُر اعتماد بننا چاہتے ہو؟ امام ابو حنیفہؒ، امام شافعیؒ، امام مالکؒ، امام احمدؒ اور امام بخاریؒ سب کا ایک ہی مشترکہ راز تھا: اُن سب کے نزدیک نماز دل اور دماغ دونوں کی سب سے طاقتور غذا تھی!",
        },
      },
      {
        t: "story",
        title: {
          en: "Story 1 · Imam Abu Hanifah (R.H) — “The Peg” of Peaceful Prayer!",
          ur: "کہانی ١ · امام اعظم ابو حنیفہؒ — رات کی پُرسکون نماز کے عاشق!",
        },
        text: {
          en: "More than twelve hundred years ago, in the city of Kufah, lived a brilliant merchant and the greatest scholar of his time: Imam Abu Hanifah (R.H). People waited in line just to hear his wise answers! He was smart, polite, well-dressed, and deeply generous — and his neighbours had the funniest, sweetest nickname for him: “Al-Watad” — THE PEG! Do you know why they called him “the peg”? Because whenever he stood up at night to pray, he stayed so peaceful, steady, and focused — never fidgeting, never rushing, never looking around — that he stood as still and firm as a wooden peg planted in the ground! One classical report tells how on a quiet night he reached one short verse of the Quran about the Day of Judgement, and he loved pondering it so deeply that he kept repeating it softly with warm, loving tears all the way until Fajr! Imagine feeling THAT close to Allah — no loneliness, no boredom, only pure light filling the whole room!",
          ur: "آج سے بارہ سو سال سے بھی پہلے کوفہ شہر میں ایک نہایت ذہین تاجر اور عظیم عالم رہتے تھے: حضرت امام ابو حنیفہؒ! لوگ دُور دُور سے اُن کی دانشمندی سننے آتے تھے۔ وہ خوش لباس، سخی اور نہایت بااخلاق تھے — اور اُن کے محلے والے پیار سے اُنہیں ’’الوَتَد‘‘ (یعنی میخ/کھونٹی) کہہ کر پکارتے تھے! جانتے ہو کیوں؟ کیونکہ جب وہ رات کو نماز میں کھڑے ہوتے تھے تو اتنے پرسکون، خاموش اور مستحکم کھڑے رہتے تھے — نہ اِدھر اُدھر ہلتے، نہ جلدی کرتے — گویا زمین میں ایک مضبوط میخ گڑی ہو! سیرت کی کتابوں میں آتا ہے کہ ایک رات نماز میں قیامت کی ایک پیاری آیت پر اُن کا دل ایسا ٹھہرا کہ وہ محبت اور خشیت کے آنسوؤں کے ساتھ صبح فجر تک اُسی آیت کو دہراتے رہے! ذرا سوچو اللہ کے اتنے قریب ہو کر کتنی خوشی اور روشنی محسوس ہوتی ہوگی!",
        },
      },
      {
        t: "p",
        text: {
          en: "Historical note: Classical biographies of the great Imams remind us that true brilliance comes from combining hard study with sincere worship — Salah does not steal study time; it blesses study time with focus and peace!",
          ur: "تاریخی نوٹ: عظیم ائمہ کی سوانح عمری ہمیں سکھاتی ہے کہ اصل کامیابی محنت کے ساتھ سچی عبادت جوڑنے میں ہے — نماز پڑھائی کا وقت نہیں چراتی بلکہ وقت میں برکت اور ذہن میں تیزی لاتی ہے!",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Try standing still like a calm “peg” during just one prayer today — no scratching, no checking the clock, only calm words with Allah!",
            ur: "آج صرف ایک نماز میں ’’پُرسکون میخ‘‘ کی طرح بالکل ہلے بغیر اطمینان سے کھڑے ہو کر دیکھو — کتنا مزہ آتا ہے!",
          },
        ],
      },
    ],
  },

  /* ===================== 5.8 — GREAT IMAMS (Page 2 of 2) ===================== */
  {
    kind: "content",
    topic: "5.8",
    title: {
      en: "5.8 Great Imams — Finding Sweetness in Every Rak‘ah (Page 2 of 2)",
      ur: "٥.٨ ائمہ کرامؒ — ہر رکعت کی مٹھاس (صفحہ ٢ از ٢)",
    },
    blocks: [
      {
        t: "story",
        title: {
          en: "Story 2 · Imam Al-Bukhari (R.H) — Two Rak‘ahs Before Every Great Idea!",
          ur: "کہانی ٢ · امام بخاریؒ — ہر اہم کام سے پہلے دو رکعت نماز!",
        },
        text: {
          en: "Have you noticed how often our book quotes “Sahih al-Bukhari”? That treasure book of the Prophet’s ﷺ sayings was gathered over 16 joyful years by Imam Muhammad ibn Isma‘il al-Bukhari (R.H) — a scholar with a memory so sharp it amazed everyone around him! Now guess the amazing habit he followed before placing EVERY SINGLE authentic hadith into his book? He never just scribbled carelessly! Every single time, Imam Al-Bukhari (R.H) would make fresh, clean wudu, stand calmly on his prayer mat, pray TWO peaceful rak‘ahs asking Allah for clear understanding and accuracy — and ONLY then dip his pen in ink to write! Think about that: more than seven thousand times, he turned to Salah before doing his homework for the Ummah! No wonder his book is still read and loved in every corner of the world over a thousand years later! Children, whenever you have a big test, a tricky maths question, or an important dream, copy Imam Al-Bukhari’s winning secret: ask Allah in two calm rak‘ahs first!",
          ur: "کیا تم نے غور کیا کہ ہماری اس کتاب میں بار بار ’’صحیح البخاری‘‘ کا حوالہ آتا ہے؟ نبی کریم ﷺ کے فرامین کا یہ انمول خزانہ امام محمد بن اسماعیل بخاریؒ نے 16 سال کی محنت سے جمع کیا تھا — اُن کا حافظہ اتنا تیز تھا کہ دنیا حیران رہ جاتی تھی! اب سنو اُن کی حیرت انگیز عادت: وہ اپنی کتاب میں ہر ایک حدیث لکھنے سے پہلے کیا کرتے تھے؟ وہ کبھی جلدی بازی میں قلم نہیں اٹھاتے تھے! ہر مرتبہ تازہ وضو کرتے، نہایت ادب سے جائے نماز پر کھڑے ہو کر 2 سکون بھری رکعتیں پڑھتے، اللہ سے رہنمائی مانگتے — اور تب ہی قلم سیاہی میں ڈبو کر حدیث لکھتے تھے! ذرا سوچو، ہزاروں بار اُنہوں نے اپنے عظیم کام سے پہلے نماز سے مدد مانگی! تبھی ہزار سال بعد بھی اُن کی کتاب دنیا کے کونے کونے میں محبت سے پڑھی جاتی ہے! پیارے بچو، جب بھی تمہارا بڑا ٹیسٹ ہو یا کوئی مشکل سوال ہو، امام بخاریؒ کا یہ کامیاب راز اپناؤ: پہلے وضو اور دو رکعت نماز میں اللہ سے مدد مانگو!",
        },
      },
      {
        t: "table",
        head: [
          { en: "Great Scholar", ur: "عظیم امامؒ" },
          { en: "Their Joyful Salah Habit", ur: "اُن کی پیاری نماز کی عادت" },
        ],
        rows: [
          [
            { en: "Imam Abu Hanifah (R.H)", ur: "امام ابو حنیفہؒ" },
            { en: "Stood calmly in night prayer like a steady peg, tasting deep love in the Quran.", ur: "رات کی نماز میں اطمینان اور محبت کے ساتھ قرآن کی لذت محسوس فرماتے۔" },
          ],
          [
            { en: "Imam Al-Bukhari (R.H)", ur: "امام بخاریؒ" },
            { en: "Made fresh wudu and prayed 2 calm rak‘ahs before writing each hadith in his Sahih!", ur: "ہر حدیث لکھنے سے پہلے وضو کر کے 2 رکعت نماز پڑھ کر اللہ سے برکت مانگتے!" },
          ],
        ],
      },
      {
        t: "apply",
        items: [
          {
            en: "Before your next school exam or big homework project, make fresh wudu, pray 2 calm rak‘ahs asking “Rabbi zidni ilma” (O Lord, increase me in knowledge)!",
            ur: "اگلے اسکول ٹیسٹ یا بڑے ہوم ورک سے پہلے وضو کر کے 2 رکعت پڑھو اور دعا کرو: ’’رب زدنی علماً‘‘ (اے میرے رب، میرے علم میں اضافہ فرما)!",
          },
          {
            en: "Say Alhamdulillah tonight for the brilliant Muslim scholars who loved both learning and Salah!",
            ur: "آج ان عظیم علماء کے لیے الحمد للہ کہو جنہوں نے علم اور نماز دونوں سے محبت کی!",
          },
        ],
      },
    ],
  },

  /* ===================== 5.9 — AWLIYA ALLAH (Page 1 of 2) ===================== */
  {
    kind: "content",
    topic: "5.9",
    title: {
      en: "5.9 Awliya Allah — Stories of Calm & Lasting Joy (Page 1 of 2)",
      ur: "٥.٩ اولیائے کرامؒ — سکون اور خوشی کے واقعات (صفحہ ١ از ٢)",
    },
    blocks: [
      { t: "h", text: { en: "Who Are the Awliya (Close Friends of Allah)?", ur: "اولیائے اللہ (اللہ کے دوست) کون ہوتے ہیں؟" } },
      {
        t: "img",
        src: lanternBook,
        side: "left",
        alt: {
          en: "A gentle glowing lantern beside a book of wisdom at twilight",
          ur: "شام کے وقت علم و عرفان کی کتاب کے پاس روشن چراغ",
        },
      },
      {
        t: "p",
        text: {
          en: "The Quran teaches us in Surah Yunus (10:62–63) who the Awliya (close friends of Allah) are: “No fear shall be upon them, nor shall they grieve — those who believed and kept Allah in mind!” They are ordinary people who became extraordinary friends of Allah through sincere faith, kind hearts, and loving every single Salah!",
          ur: "قرآن مجید سورۃ یونس (١٠:٦٢–٦٣) میں اولیائے اللہ کی خوبصورت پہچان بتاتا ہے: ’’اُن پر نہ کوئی خوف ہوگا اور نہ وہ غمگین ہوں گے — جو ایمان لائے اور اللہ سے ڈرتے (تقویٰ رکھتے) رہے!‘‘ یہ وہ نیک بندے تھے جو سچے ایمان، نرم دل اور ہر نماز سے گہری محبت کے باعث اللہ کے خاص دوست بن گئے!",
        },
      },
      {
        t: "story",
        title: {
          en: "Story 1 · Urwah ibn az-Zubayr (R.H) — Gratitude Even on the Hardest Day",
          ur: "کہانی ١ · حضرت عروہ بن زبیرؒ — مشکل ترین دن بھی شکر اور نماز!",
        },
        text: {
          en: "Urwah ibn az-Zubayr (R.H) — the noble nephew of Sayyidah Aishah (R.A) and one of the wisest righteous scholars of early Madinah — loved praying so deeply that he stayed cheerful in every season of life! One day, during a trip, a painful illness struck his leg so badly that doctors had to remove his foot to save his life. Imagine how terrifying that would be! When doctors offered him strong medicine to dull his mind while they treated him, classical histories record that he gently smiled and said something amazing: “Wait until I stand in Salah — for when my heart talks to Allah, I taste such peace that my pain fades into the background!” And after the painful day ended, when a friend came gently to comfort him, Urwah (R.H) lifted his grateful eyes and said: “Alhamdulillah! Allah took one limb, yet He left me THREE healthy ones, a loving heart, and a tongue that still praises Him!” Such unshakable joy comes only from a heart plugged straight into Allah through Salah!",
          ur: "حضرت عروہ بن زبیرؒ — حضرت عائشہؓ کے پیارے بھانجے اور مدینہ منورہ کے جلیل القدر بزرگ و عالم — نماز سے ایسی محبت رکھتے تھے کہ ہر حال میں مسکراتے اور مطمئن رہتے تھے! ایک سفر کے دوران اُن کے پاؤں میں شدید تکلیف ہو گئی جس کے باعث ڈاکٹروں کو جان بچانے کے لیے پاؤں کاٹنے کا فیصلہ کرنا پڑا۔ جب ڈاکٹروں نے بے ہوش کرنے والی دوا پیش کی تو تاریخی روایات میں آتا ہے کہ آپؒ نے مسکرا کر فرمایا: ’’جب میں نماز میں کھڑا ہوں تو میرے دل کو اللہ کے ذکر سے اتنا سکون ملتا ہے کہ مجھے دنیا کی تکلیف کا احساس کم ہو جاتا ہے!‘‘ اور اُس مشکل دن کے بعد جب دوست تسلی دینے آئے تو آپؒ نے شکر بھری آنکھوں سے فرمایا: ’’الحمد للہ! اللہ نے ایک عضو لیا تو تین سلامت رکھے، محبت کرنے والا دل اور اللہ کا شکر کرنے والی زبان عطا فرمائی!‘‘ ایسا لاجواب سکون صرف اُس دل کو ملتا ہے جو نماز کے ذریعے اللہ سے جڑا ہو!",
        },
      },
      {
        t: "ayah",
        ar: "أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
        ref: { en: "Surah Yunus 10:62", ur: "سورۃ یونس ١٠:٦٢" },
        text: {
          en: "“Surely, upon the friends of Allah there is no fear, nor shall they grieve.”",
          ur: "’’سن لو! اللہ کے دوستوں پر نہ کوئی خوف ہوگا اور نہ وہ غمگین ہوں گے۔‘‘",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Whenever something small goes wrong (a lost pen, a rainy picnic), copy Urwah (R.H): count 3 blessings you STILL have and say Alhamdulillah!",
            ur: "جب بھی کوئی چھوٹی پریشانی آئے تو حضرت عروہؒ کی طرح فوراً اپنی 3 موجودہ نعمتیں گن کر دل سے الحمد للہ کہو!",
          },
        ],
      },
    ],
  },

  /* ===================== 5.9 — AWLIYA ALLAH (Page 2 of 2) ===================== */
  {
    kind: "content",
    topic: "5.9",
    title: {
      en: "5.9 Awliya Allah — Stories of Calm & Lasting Joy (Page 2 of 2)",
      ur: "٥.٩ اولیائے کرامؒ — سکون اور خوشی کے واقعات (صفحہ ٢ از ٢)",
    },
    blocks: [
      {
        t: "story",
        title: {
          en: "Story 2 · Thabit al-Bunani (R.H) — The Secret of Turning Effort into Joy!",
          ur: "کہانی ٢ · حضرت ثابت البنانیؒ — ”نماز کو دل کی سب سے بڑی خوشی کیسے بنائیں؟“",
        },
        text: {
          en: "Do you sometimes wonder: “Will praying ALWAYS feel a little hard at the start?” Listen to the joyful, honest confession of a famous righteous friend of Allah from Basrah named Thabit al-Bunani (R.H)! In classical biographies, he smiled knowingly and told his students the sweetest secret anyone starting prayer needs to hear: “I worked patiently on myself to enjoy the Quran and Salah for twenty years — and then Allah let me enjoy its pure sweetness for twenty glorious years! There is nothing in the whole world sweeter than standing before Allah in prayer!” Isn’t that the happiest encouragement in the universe? Just like riding a bicycle feels wobbly on day one, then suddenly feels like FLYING down a sunny road — Salah feels new and hard only for the first few steps! Keep showing up every single day with a hopeful smile, and one wonderful morning you will wake up thinking: “I can’t wait for Fajr! I can’t wait to talk to Allah!”",
          ur: "کیا تمہارے ذہن میں کبھی یہ سوال آتا ہے: ’’کیا نماز ہمیشہ شروع میں تھوڑی مشکل لگے گی؟‘‘ تو بصرہ کے مشہور بزرگ اور ولی اللہ حضرت ثابت البنانیؒ کا یہ دل خوش کر دینے والا راز سنو! آپؒ نے مسکرا کر اپنے شاگردوں کو وہ سب سے پیاری بات بتائی جو ہر نمازی کو سننی چاہیے: ’’میں نے بیس سال اپنے نفس کے ساتھ صبر اور کوشش کی کہ نماز اور قرآن کا ذوق پیدا ہو — پھر اللہ نے اگلے بیس سال مجھے نماز کی ایسی بے مثال مٹھاس عطا فرمائی کہ دنیا میں کوئی چیز اس سے زیادہ میٹھی نہ رہی!‘‘ ہے نا یہ سب سے پیاری خوشخبری؟ جس طرح سائیکل چلانا پہلے دن مشکل لگتا ہے مگر کچھ دن بعد ہوا سے باتیں کرنے کا مزہ آتا ہے — بالکل اسی طرح نماز بھی شروع میں نئی لگتی ہے، لیکن روزانہ محبت اور مستقل مزاجی سے پڑھتے رہو تو ایک خوشگوار دن آتا ہے جب دل خود خوشی سے پکار اٹھتا ہے: ’’کب فجر ہو اور میں اپنے اللہ سے بات کروں!‘‘",
        },
      },
      {
        t: "table",
        head: [
          { en: "Stage of My Namaz Journey", ur: "میرے نماز کے سفر کا مرحلہ" },
          { en: "What Happens Inside My Heart", ur: "میرے دل میں کیا تبدیلی آتی ہے" },
        ],
        rows: [
          [
            { en: "Week 1: Trying Bravely", ur: "ہفتہ ١: ہمت سے آغاز" },
            { en: "Feels a little new, yet Allah writes HUGE rewards for every step!", ur: "تھوڑا نیا محسوس ہوتا ہے مگر اللہ ہر قدم پر ڈھیروں نیکیاں لکھتا ہے!" },
          ],
          [
            { en: "Month 1: Building a Habit", ur: "مہینہ ١: پیاری عادت بننا" },
            { en: "Your feet start walking to the prayer mat automatically when Adhan calls!", ur: "اذان سنتے ہی قدم خود بخود جائے نماز کی طرف بڑھنے لگتے ہیں!" },
          ],
          [
            { en: "Soon After: Pure Sweetness!", ur: "کچھ ہی عرصے بعد: سچی مٹھاس!" },
            { en: "Like the Anbiya, Sahaba & Awliya, Salah becomes the HAPPIEST part of your whole day!", ur: "انبیا، صحابہؓ اور اولیاؒ کی طرح نماز دن کا سب سے پُرسکون اور خوشگوار وقت بن جاتی ہے!" },
          ],
        ],
      },
      {
        t: "apply",
        items: [
          {
            en: "You just read 12 inspiring stories of Anbiya, Sahaba, Imams & Awliya! Make your own “Friend of Allah” promise today: “I will enjoy my 5 daily prayers with a smiling heart!”",
            ur: "تم نے انبیاؑ، صحابہؓ، ائمہؒ اور اولیاؒ کے 12 ایمان افروز واقعات پڑھے! آج ’’اللہ کا دوست‘‘ بننے کا وعدہ کرو: ’’میں اپنی پانچوں نمازیں مسکراتے دل سے پڑھوں گا!‘‘",
          },
          {
            en: "Read ONE story from Topics 5.4–5.9 aloud to your parents or siblings every evening this week!",
            ur: "اِس ہفتے ہر شام اپنے والدین یا بہن بھائیوں کو 5.4 تا 5.9 میں سے ایک پیاری کہانی سناؤ!",
          },
        ],
      },
    ],
  },
];
