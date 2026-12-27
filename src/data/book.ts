import cover from "@/assets/cover.jpg";
import nature from "@/assets/nature.jpg";
import childrenMadinah from "@/assets/children-madinah.jpg";
import familySalam from "@/assets/family-salam.jpg";
import architecture from "@/assets/architecture.jpg";
import wudu from "@/assets/wudu.jpg";
import ramadan from "@/assets/ramadan.jpg";
import quran from "@/assets/quran.jpg";
import lanternBook from "@/assets/lantern-book.jpg";
import { rabiPages, rabiChapter } from "./rabi";
import { islamPages } from "./islam";
import { extraRabiPages, extraRabiTopics } from "./rabi-extra";
import { quranGuidePages } from "./quran-guide";
import { namazChapter, namazPages } from "./namaz";

export const images = { cover, nature, childrenMadinah, familySalam, architecture, wudu, ramadan, quran };

export type Bi = { en: string; ur: string };

export type Block =
  | { t: "h"; text: Bi }
  | { t: "p"; text: Bi }
  | { t: "img"; src: string; alt: Bi; side: "left" | "right" }
  | { t: "ayah"; ar: string; ref: Bi; text: Bi }
  | { t: "hadith"; ref: Bi; text: Bi }
  | { t: "story"; title: Bi; text: Bi }
  | { t: "apply"; items: Bi[] }
  | { t: "list"; items: Bi[] }
  | { t: "table"; head: Bi[]; rows: Bi[][] };

export type Question =
  | { type: "mcq"; q: Bi; options: Bi[]; answer: number }
  | { type: "tf"; q: Bi; answer: boolean }
  | { type: "fill"; q: Bi; answer: Bi };

export type Quiz = { id: string; title: Bi; questions: Question[] };

export type Page =
  | { kind: "cover" }
  | { kind: "back" }
  | { kind: "toc" }
  | { kind: "certificate" }
  | { kind: "exercise"; chapter: string; part: "mcq" | "short" }
  | { kind: "practice" | "guide"; topic: string; title: Bi }
  | { kind: "content"; topic: string; title: Bi; blocks: Block[] }
  | { kind: "quiz"; topic: string; quiz: Quiz };

export const strings = {
  title: { en: "Ikhlaqiat-o-Ibadat", ur: "اخلاقیات و عبادات" },
  subtitle: {
    en: "Written by International Learn Quran Academy",
    ur: "تحریر: انٹرنیشنل لرن قرآن اکیڈمی",
  },
  tagline: { en: "Ethics & Worship — A Book for Growing Hearts", ur: "بچوں کے دل سنوارنے والی کتاب — اخلاق اور عبادات" },
  toc: { en: "Table of Contents", ur: "فہرست" },
  page: { en: "Page", ur: "صفحہ" },
  hadith: { en: "Hadith", ur: "حدیث" },
  story: { en: "Story of a Companion", ur: "صحابی کی کہانی" },
  ayah: { en: "Quranic Ayah", ur: "قرآنی آیت" },
  apply: { en: "Practise It Today", ur: "آج ہی عمل کریں" },
  quiz: { en: "Quiz Time", ur: "سوال و جواب" },
  check: { en: "Check Answers", ur: "جوابات دیکھیں" },
  retry: { en: "Try Again", ur: "دوبارہ کوشش" },
  score: { en: "Score", ur: "اسکور" },
  true: { en: "True", ur: "درست" },
  false: { en: "False", ur: "غلط" },
  typeHere: { en: "Type your answer…", ur: "اپنا جواب لکھیں…" },
};

/* ------------------------------------------------------------------ */

const c1t1: Page[] = [
  {
    kind: "content",
    topic: "1.1",
    title: { en: "1.1 Who is Allah?", ur: "١.١ اللہ کون ہے؟" },
    blocks: [
      { t: "h", text: { en: "The Creator and His Blessings", ur: "خالق اور اس کی نعمتیں" } },
      {
        t: "img",
        src: nature,
        side: "right",
        alt: { en: "A starry sky above mountains and a fresh water stream", ur: "پہاڑوں اور چشمے کے اوپر ستاروں بھرا آسمان" },
      },
      {
        t: "p",
        text: {
          en: "Allah is the One who made everything you can see and everything you cannot see. He made the tall mountains, the deep oceans, the tiny ant and the shining stars. Nobody made Allah, and nothing is like Him. Believing that Allah is One, alone, with no partner, is called Tawheed. It is the very first and the most beautiful lesson of our faith.",
          ur: "اللہ وہ ذات ہے جس نے ہر وہ چیز بنائی جو تم دیکھ سکتے ہو اور وہ بھی جو تم نہیں دیکھ سکتے۔ اُس نے بلند پہاڑ، گہرے سمندر، ننھی چیونٹی اور چمکتے ستارے بنائے۔ اللہ کو کسی نے نہیں بنایا، اور کوئی چیز اُس جیسی نہیں۔ اللہ کو ایک ماننا، بغیر کسی شریک کے، توحید کہلاتا ہے۔ یہی ہمارے ایمان کا پہلا اور سب سے خوبصورت سبق ہے۔",
        },
      },
      {
        t: "p",
        text: {
          en: "Look around your day: cool water when you are thirsty, warm food on your plate, a mother's hug, a father's care, eyes that see and legs that run. Each one is a gift from Allah. A grateful child says Alhamdulillah — all praise belongs to Allah — and a grateful heart is always a happy heart.",
          ur: "اپنے دن پر نظر ڈالو: پیاس میں ٹھنڈا پانی، پلیٹ میں گرم کھانا، ماں کی گود، باپ کی شفقت، دیکھنے والی آنکھیں اور دوڑنے والے پاؤں۔ ہر ایک اللہ کا عطیہ ہے۔ شکر گزار بچہ الحمدللہ کہتا ہے، اور شکر گزار دل ہمیشہ خوش رہتا ہے۔",
        },
      },
      {
        t: "ayah",
        ar: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
        ref: { en: "Surah Ibrahim 14:7", ur: "سورۃ ابراہیم ١٤:٧" },
        text: {
          en: "“If you are grateful, I will surely increase you (in favour).”",
          ur: "’’اگر تم شکر کرو گے تو میں تمہیں اور زیادہ دوں گا۔‘‘",
        },
      },
    ],
  },
  {
    kind: "content",
    topic: "1.1",
    title: { en: "1.1 Gratitude Every Day", ur: "١.١ روزانہ کا شکر" },
    blocks: [
      {
        t: "hadith",
        ref: { en: "Sahih Muslim 2734", ur: "صحیح مسلم ٢٧٣٤" },
        text: {
          en: "The Prophet ﷺ said: “Allah is pleased with a servant who eats a meal and praises Him for it, or drinks a sip and praises Him for it.”",
          ur: "نبی کریم ﷺ نے فرمایا: ’’اللہ اپنے بندے سے خوش ہوتا ہے کہ وہ کھانا کھائے تو اُس پر اللہ کی حمد کرے، یا پانی پیے تو اُس پر اللہ کی حمد کرے۔‘‘",
        },
      },
      {
        t: "story",
        title: { en: "The Night Abu Dharr Counted the Stars", ur: "وہ رات جب ابوذرؓ نے ستارے گنے" },
        text: {
          en: "Abu Dharr al-Ghifari (R.A) loved to sit outside at night in the quiet desert. One night he looked up at the sky full of stars and could not stop wondering: who placed each light so perfectly? He remembered the verse about the heavens and the earth and tears filled his eyes. In the morning he told his friends, “I looked at the sky, and my heart said only one word — Allah.” From that night he thanked Allah for every small thing, even a cup of milk.",
          ur: "حضرت ابوذر غفاریؓ رات کو خاموش صحرا میں بیٹھنا پسند کرتے تھے۔ ایک رات اُنہوں نے ستاروں بھرے آسمان کو دیکھا اور سوچتے رہے: ہر روشنی کو اتنی خوبصورتی سے کس نے رکھا؟ اُنہیں آسمانوں اور زمین والی آیت یاد آئی اور آنکھیں بھر آئیں۔ صبح اُنہوں نے ساتھیوں سے کہا: ’’میں نے آسمان دیکھا اور میرے دل نے صرف ایک لفظ کہا — اللہ۔‘‘ اُس رات کے بعد وہ ہر چھوٹی نعمت پر، حتیٰ کہ دودھ کے ایک پیالے پر بھی، شکر ادا کرتے تھے۔",
        },
      },
      {
        t: "apply",
        items: [
          { en: "Say Alhamdulillah after every meal and every glass of water.", ur: "ہر کھانے اور ہر گلاس پانی کے بعد الحمدللہ کہو۔" },
          { en: "Each night, name three blessings of the day before you sleep.", ur: "ہر رات سونے سے پہلے دن کی تین نعمتیں گنو۔" },
          { en: "Thank one person today for something they did for you.", ur: "آج کسی ایک شخص کا شکریہ ادا کرو۔" },
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "1.1",
    quiz: {
      id: "q1.1",
      title: { en: "Quiz — Who is Allah?", ur: "سوالات — اللہ کون ہے؟" },
      questions: [
        {
          type: "mcq",
          q: { en: "Believing Allah is One with no partner is called:", ur: "اللہ کو ایک ماننا، بغیر شریک کے، کہلاتا ہے:" },
          options: [
            { en: "Tawheed", ur: "توحید" },
            { en: "Sabr", ur: "صبر" },
            { en: "Amanah", ur: "امانت" },
            { en: "Salam", ur: "سلام" },
          ],
          answer: 0,
        },
        {
          type: "mcq",
          q: { en: "Which surah says: “If you are grateful, I will increase you”?", ur: "کس سورۃ میں ہے: ’’اگر شکر کرو گے تو زیادہ دوں گا‘‘؟" },
          options: [
            { en: "Surah Al-Fatihah", ur: "سورۃ الفاتحہ" },
            { en: "Surah Ibrahim", ur: "سورۃ ابراہیم" },
            { en: "Surah Al-Ikhlas", ur: "سورۃ الاخلاص" },
            { en: "Surah An-Nas", ur: "سورۃ الناس" },
          ],
          answer: 1,
        },
        { type: "tf", q: { en: "Allah was created by someone else.", ur: "اللہ کو کسی اور نے بنایا ہے۔" }, answer: false },
        { type: "tf", q: { en: "Water, food and family are blessings from Allah.", ur: "پانی، کھانا اور خاندان اللہ کی نعمتیں ہیں۔" }, answer: true },
        {
          type: "fill",
          q: { en: "After eating we should say ______.", ur: "کھانے کے بعد ہمیں ______ کہنا چاہیے۔" },
          answer: { en: "alhamdulillah", ur: "الحمدللہ" },
        },
        {
          type: "mcq",
          q: { en: "Which companion loved to reflect on the starry sky?", ur: "کون سے صحابی ستاروں بھرے آسمان پر غور کرتے تھے؟" },
          options: [
            { en: "Abu Dharr al-Ghifari (R.A)", ur: "ابوذر غفاریؓ" },
            { en: "Bilal (R.A)", ur: "بلالؓ" },
            { en: "Khalid ibn Walid (R.A)", ur: "خالد بن ولیدؓ" },
            { en: "Salman al-Farsi (R.A)", ur: "سلمان فارسیؓ" },
          ],
          answer: 0,
        },
        { type: "tf", q: { en: "A grateful heart is a happy heart.", ur: "شکر گزار دل خوش دل ہوتا ہے۔" }, answer: true },
      ],
    },
  },
];

const c1t2: Page[] = [
  {
    kind: "content",
    topic: "1.2",
    title: { en: "1.2 Knowing Prophet Muhammad ﷺ", ur: "١.٢ نبی کریم ﷺ کی پہچان" },
    blocks: [
      {
        t: "img",
        src: childrenMadinah,
        side: "left",
        alt: { en: "Children playing in an old Arabian town street", ur: "قدیم عرب بستی کی گلی میں کھیلتے بچے" },
      },
      {
        t: "p",
        text: {
          en: "Prophet Muhammad ﷺ was born in the blessed city of Makkah in the Year of the Elephant. Even before he received revelation, the people of Makkah called him Al-Amin — the trustworthy one — because he never told a lie and never broke a promise. Allah chose him as the final Messenger, and his life became the best example for every boy and girl.",
          ur: "نبی کریم ﷺ مکہ مکرمہ میں عام الفیل میں پیدا ہوئے۔ نبوت سے پہلے ہی اہلِ مکہ اُنہیں الامین یعنی امانت دار کہتے تھے، کیونکہ آپ ﷺ نے کبھی جھوٹ نہ بولا اور نہ کبھی وعدہ توڑا۔ اللہ نے آپ ﷺ کو آخری رسول چنا، اور آپ ﷺ کی زندگی ہر بچے اور بچی کے لیے بہترین نمونہ بن گئی۔",
        },
      },
      { t: "h", text: { en: "His Blessed Family", ur: "آپ ﷺ کا مبارک خاندان" } },
      {
        t: "table",
        head: [
          { en: "Relation", ur: "رشتہ" },
          { en: "Name", ur: "نام" },
        ],
        rows: [
          [{ en: "Father", ur: "والد" }, { en: "Abdullah ibn Abd al-Muttalib", ur: "عبد اللہ بن عبد المطلب" }],
          [{ en: "Mother", ur: "والدہ" }, { en: "Aminah bint Wahb", ur: "آمنہ بنت وہب" }],
          [{ en: "Grandfather", ur: "دادا" }, { en: "Abd al-Muttalib", ur: "عبد المطلب" }],
          [{ en: "Uncle", ur: "چچا" }, { en: "Abu Talib", ur: "ابو طالب" }],
          [
            { en: "Sons", ur: "صاحبزادے" },
            { en: "Qasim, Abdullah, Ibrahim", ur: "قاسم، عبد اللہ، ابراہیم" },
          ],
          [
            { en: "Daughters", ur: "صاحبزادیاں" },
            { en: "Zainab, Ruqayyah, Umm Kulthum, Fatimah (R.A)", ur: "زینب، رقیہ، ام کلثوم، فاطمہؓ" },
          ],
        ],
      },
    ],
  },
  {
    kind: "content",
    topic: "1.2",
    title: { en: "1.2 The Prophet ﷺ and Children", ur: "١.٢ نبی ﷺ اور بچے" },
    blocks: [
      {
        t: "p",
        text: {
          en: "The Prophet ﷺ loved children dearly. He would pass by children playing and greet them with Salam. He stroked their heads, joked gently with them, and carried his little granddaughter Umamah even while praying. When a small boy's pet bird died, the Prophet ﷺ visited him and comforted him with a kind smile.",
          ur: "نبی کریم ﷺ بچوں سے بے حد محبت فرماتے۔ آپ ﷺ کھیلتے بچوں کے پاس سے گزرتے تو اُنہیں سلام کرتے۔ آپ ﷺ اُن کے سر پر ہاتھ پھیرتے، نرمی سے دل لگی کرتے، اور اپنی نواسی امامہؓ کو نماز میں بھی اٹھائے رکھتے۔ جب ایک بچے کی چڑیا مر گئی تو آپ ﷺ نے اُس سے ملاقات کی اور مسکرا کر تسلی دی۔",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 6247", ur: "صحیح البخاری ٦٢٤٧" },
        text: {
          en: "Anas ibn Malik (R.A) said: “The Prophet ﷺ used to pass by children and greet them with Salam.”",
          ur: "حضرت انس بن مالکؓ فرماتے ہیں: ’’نبی کریم ﷺ بچوں کے پاس سے گزرتے تو اُنہیں سلام کہتے تھے۔‘‘",
        },
      },
      {
        t: "story",
        title: { en: "Anas (R.A): Ten Years, Not One Scolding", ur: "انسؓ: دس سال، ایک بار بھی ڈانٹ نہیں" },
        text: {
          en: "Anas (R.A) served the Prophet ﷺ for ten years, from when he was a boy. He said, “He never once said ‘uff’ to me, never asked why I did something, or why I did not do something.” Once Anas was sent on an errand but stopped to play with friends. The Prophet ﷺ came, placed a gentle hand on his head, smiled and asked, “Did you go where I sent you, little Anas?” — with kindness, not anger.",
          ur: "حضرت انسؓ بچپن سے دس سال تک نبی ﷺ کی خدمت میں رہے۔ وہ کہتے ہیں: ’’آپ ﷺ نے مجھے کبھی اُف تک نہ کہا، نہ کبھی پوچھا کہ یہ کیوں کیا یا وہ کیوں نہ کیا۔‘‘ ایک بار آپؓ کو کسی کام سے بھیجا گیا مگر وہ راستے میں بچوں کے ساتھ کھیلنے لگے۔ نبی ﷺ تشریف لائے، نرمی سے سر پر ہاتھ رکھا، مسکرائے اور فرمایا: ’’اے چھوٹے انس، کیا تم وہاں گئے جہاں میں نے بھیجا تھا؟‘‘ — غصے سے نہیں، محبت سے۔",
        },
      },
      {
        t: "ayah",
        ar: "لَقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ",
        ref: { en: "Surah Al-Ahzab 33:21", ur: "سورۃ الاحزاب ٣٣:٢١" },
        text: {
          en: "“Indeed, in the Messenger of Allah you have an excellent example.”",
          ur: "’’یقیناً تمہارے لیے رسول اللہ ﷺ میں بہترین نمونہ ہے۔‘‘",
        },
      },
      {
        t: "apply",
        items: [
          { en: "Greet younger children with Salam and a smile.", ur: "چھوٹے بچوں کو مسکرا کر سلام کہو۔" },
          { en: "Speak softly when someone makes a mistake.", ur: "غلطی پر نرمی سے بات کرو۔" },
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "1.2",
    quiz: {
      id: "q1.2",
      title: { en: "Quiz — The Prophet ﷺ", ur: "سوالات — نبی کریم ﷺ" },
      questions: [
        {
          type: "mcq",
          q: { en: "What was the name of the Prophet's ﷺ mother?", ur: "نبی ﷺ کی والدہ کا نام کیا تھا؟" },
          options: [
            { en: "Aminah bint Wahb", ur: "آمنہ بنت وہب" },
            { en: "Khadijah bint Khuwaylid", ur: "خدیجہ بنت خویلد" },
            { en: "Fatimah", ur: "فاطمہ" },
            { en: "Halimah", ur: "حلیمہ" },
          ],
          answer: 0,
        },
        {
          type: "mcq",
          q: { en: "Who was the Prophet's ﷺ uncle who protected him?", ur: "نبی ﷺ کے وہ چچا کون تھے جنہوں نے حفاظت کی؟" },
          options: [
            { en: "Abu Talib", ur: "ابو طالب" },
            { en: "Abd al-Muttalib", ur: "عبد المطلب" },
            { en: "Abdullah", ur: "عبد اللہ" },
            { en: "Hamzah", ur: "حمزہ" },
          ],
          answer: 0,
        },
        { type: "tf", q: { en: "The people of Makkah called him Al-Amin.", ur: "اہلِ مکہ آپ ﷺ کو الامین کہتے تھے۔" }, answer: true },
        { type: "tf", q: { en: "The Prophet ﷺ never greeted children.", ur: "نبی ﷺ بچوں کو سلام نہیں کہتے تھے۔" }, answer: false },
        {
          type: "fill",
          q: { en: "______ (R.A) served the Prophet ﷺ for ten years.", ur: "______ ؓ نے دس سال نبی ﷺ کی خدمت کی۔" },
          answer: { en: "anas", ur: "انس" },
        },
        {
          type: "mcq",
          q: { en: "How many daughters did the Prophet ﷺ have?", ur: "نبی ﷺ کی کتنی صاحبزادیاں تھیں؟" },
          options: [
            { en: "Two", ur: "دو" },
            { en: "Three", ur: "تین" },
            { en: "Four", ur: "چار" },
            { en: "Five", ur: "پانچ" },
          ],
          answer: 2,
        },
      ],
    },
  },
];

const c1t3: Page[] = islamPages;

const c2t1: Page[] = [
  {
    kind: "content",
    topic: "2.1",
    title: { en: "2.1 A Day in the Life of a Young Muslim", ur: "٢.١ ایک مسلمان بچے کا دن" },
    blocks: [
      {
        t: "img",
        src: familySalam,
        side: "left",
        alt: { en: "A boy greeting his grandparents at the door", ur: "دروازے پر دادا دادی کو سلام کرتا بچہ" },
      },
      {
        t: "p",
        text: {
          en: "Zayd opens his eyes and says Alhamdulillah. He starts every task with Bismillah — brushing his teeth, wearing his shoes, opening his books. When he meets his grandparents he says, “Assalamu alaykum,” and kisses their hands. When his baby sister cries, he plays with her softly. In Islam, a great child respects those who are older and shows mercy to those who are younger.",
          ur: "زید آنکھ کھولتا ہے اور الحمدللہ کہتا ہے۔ وہ ہر کام بسم اللہ سے شروع کرتا ہے — دانت صاف کرنا، جوتے پہننا، کتاب کھولنا۔ جب وہ دادا دادی سے ملتا ہے تو ’’السلام علیکم‘‘ کہتا ہے اور اُن کے ہاتھ چومتا ہے۔ جب چھوٹی بہن روتی ہے تو نرمی سے بہلاتا ہے۔ اسلام میں اچھا بچہ وہ ہے جو بڑوں کا ادب کرے اور چھوٹوں پر شفقت کرے۔",
        },
      },
      { t: "h", text: { en: "The Virtue of Salam", ur: "سلام کی فضیلت" } },
      {
        t: "p",
        text: {
          en: "Salam is a dua: “Peace be upon you.” The one who greets first is closest to Allah. The one riding greets the one walking, the walking greets the sitting, and the smaller group greets the larger group.",
          ur: "سلام ایک دعا ہے: ’’تم پر سلامتی ہو۔‘‘ پہلے سلام کرنے والا اللہ کے زیادہ قریب ہے۔ سوار پیدل کو، پیدل بیٹھے ہوئے کو، اور چھوٹی جماعت بڑی جماعت کو سلام کرے۔",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 6231; Riyad as-Salihin 855", ur: "صحیح البخاری ٦٢٣١؛ ریاض الصالحین ٨٥٥" },
        text: {
          en: "“The younger should greet the older, the passer-by should greet the one sitting, and the small group should greet the larger group.”",
          ur: "’’چھوٹا بڑے کو، گزرنے والا بیٹھے ہوئے کو، اور تھوڑے لوگ زیادہ لوگوں کو سلام کریں۔‘‘",
        },
      },
    ],
  },
  {
    kind: "content",
    topic: "2.1",
    title: { en: "2.1 Truthfulness, Trust and Honesty", ur: "٢.١ سچائی، امانت اور دیانت" },
    blocks: [
      {
        t: "p",
        text: {
          en: "Truthfulness (Sidq) means your tongue says what your heart knows. A lie may look small, like saying “I finished my homework” when you did not, but every lie makes the heart weaker. Amanah means trust: returning what you borrowed, keeping a secret, and never taking what is not yours. Taking someone's property without permission — even a pencil — is stealing, and Islam forbids it completely.",
          ur: "سچائی (صدق) یہ ہے کہ زبان وہی کہے جو دل جانتا ہے۔ جھوٹ چھوٹا لگتا ہے، جیسے کہنا ’’میں نے کام مکمل کر لیا‘‘ حالانکہ نہیں کیا، مگر ہر جھوٹ دل کو کمزور کرتا ہے۔ امانت کا مطلب ہے: ادھار لی چیز واپس کرنا، راز کی حفاظت کرنا، اور دوسروں کی چیز کبھی نہ لینا۔ کسی کی چیز بغیر اجازت لینا — چاہے ایک پنسل ہی ہو — چوری ہے، اور اسلام میں یہ سختی سے منع ہے۔",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 6094; Sahih Muslim 2607", ur: "صحیح البخاری ٦٠٩٤؛ صحیح مسلم ٢٦٠٧" },
        text: {
          en: "“Truthfulness leads to righteousness, and righteousness leads to Paradise… lying leads to wickedness, and wickedness leads to the Fire.”",
          ur: "’’سچائی نیکی کی طرف لے جاتی ہے اور نیکی جنت کی طرف… اور جھوٹ گناہ کی طرف لے جاتا ہے اور گناہ آگ کی طرف۔‘‘",
        },
      },
      {
        t: "ayah",
        ar: "إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا",
        ref: { en: "Surah An-Nisa 4:58", ur: "سورۃ النساء ٤:٥٨" },
        text: {
          en: "“Indeed, Allah commands you to render trusts to whom they are due.”",
          ur: "’’بے شک اللہ تمہیں حکم دیتا ہے کہ امانتیں اُن کے حق داروں تک پہنچاؤ۔‘‘",
        },
      },
      {
        t: "story",
        title: { en: "The Shepherd Boy and Umar (R.A)", ur: "چرواہا لڑکا اور حضرت عمرؓ" },
        text: {
          en: "Umar (R.A) once tested a young shepherd: “Sell me one sheep and tell your master a wolf took it.” The boy replied, “Then where is Allah?” Umar (R.A) wept at the boy's honesty, bought his freedom and said, “These words have freed you in this world; may they free you in the next.”",
          ur: "ایک بار حضرت عمرؓ نے ایک نوجوان چرواہے کو آزمایا: ’’مجھے ایک بکری بیچ دو اور مالک سے کہہ دینا کہ بھیڑیا لے گیا۔‘‘ لڑکے نے کہا: ’’تو پھر اللہ کہاں ہے؟‘‘ حضرت عمرؓ اُس کی سچائی پر رو پڑے، اُسے آزاد کروایا اور فرمایا: ’’اِنہی الفاظ نے تمہیں دنیا میں آزاد کیا، اللہ کرے آخرت میں بھی آزاد کریں۔‘‘",
        },
      },
      {
        t: "apply",
        items: [
          { en: "Say Salam first — do not wait for others.", ur: "پہلے سلام کرو، دوسروں کا انتظار نہ کرو۔" },
          { en: "Tell the truth even when it is difficult.", ur: "مشکل وقت میں بھی سچ بولو۔" },
          { en: "Return borrowed things the same day.", ur: "ادھار لی ہوئی چیز اُسی دن واپس کرو۔" },
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "2.1",
    quiz: {
      id: "q2.1",
      title: { en: "Quiz — Daily Manners", ur: "سوالات — روزمرہ اخلاق" },
      questions: [
        {
          type: "mcq",
          q: { en: "Who is closest to Allah when two Muslims meet?", ur: "دو مسلمان ملیں تو اللہ کے زیادہ قریب کون ہے؟" },
          options: [
            { en: "The one who greets first", ur: "جو پہلے سلام کرے" },
            { en: "The older one", ur: "جو بڑا ہو" },
            { en: "The taller one", ur: "جو لمبا ہو" },
            { en: "The one who stays silent", ur: "جو خاموش رہے" },
          ],
          answer: 0,
        },
        {
          type: "mcq",
          q: { en: "Amanah means:", ur: "امانت کا مطلب ہے:" },
          options: [
            { en: "Being funny", ur: "مذاق کرنا" },
            { en: "Trustworthiness", ur: "امانت داری" },
            { en: "Being fast", ur: "تیز ہونا" },
            { en: "Being rich", ur: "امیر ہونا" },
          ],
          answer: 1,
        },
        { type: "tf", q: { en: "Taking a classmate's pencil without asking is stealing.", ur: "ساتھی کی پنسل بغیر پوچھے لینا چوری ہے۔" }, answer: true },
        { type: "tf", q: { en: "A small lie is harmless.", ur: "چھوٹا جھوٹ بے ضرر ہے۔" }, answer: false },
        {
          type: "fill",
          q: { en: "The shepherd boy asked Umar (R.A): “Then where is ______?”", ur: "چرواہے نے حضرت عمرؓ سے کہا: ’’تو پھر ______ کہاں ہے؟‘‘" },
          answer: { en: "allah", ur: "اللہ" },
        },
        {
          type: "mcq",
          q: { en: "Truthfulness leads to righteousness, and righteousness leads to:", ur: "سچائی نیکی کی طرف اور نیکی کس طرف لے جاتی ہے؟" },
          options: [
            { en: "Wealth", ur: "دولت" },
            { en: "Fame", ur: "شہرت" },
            { en: "Paradise", ur: "جنت" },
            { en: "Sleep", ur: "نیند" },
          ],
          answer: 2,
        },
        { type: "tf", q: { en: "We should be kind to those younger than us.", ur: "ہمیں اپنے سے چھوٹوں پر شفقت کرنی چاہیے۔" }, answer: true },
      ],
    },
  },
];

const c2t2: Page[] = [
  {
    kind: "content",
    topic: "2.2",
    title: { en: "2.2 Basic Islamic Etiquettes", ur: "٢.٢ بنیادی اسلامی آداب" },
    blocks: [
      {
        t: "p",
        text: {
          en: "Adab means good manners in small everyday things. The Prophet ﷺ taught children exactly how to eat, drink, sleep and enter the home. These little habits turn an ordinary day into worship.",
          ur: "ادب کا مطلب ہے چھوٹے چھوٹے روزمرہ کاموں میں اچھا سلیقہ۔ نبی کریم ﷺ نے بچوں کو سکھایا کہ کیسے کھائیں، پییں، سوئیں اور گھر میں داخل ہوں۔ یہی چھوٹی عادتیں عام دن کو عبادت بنا دیتی ہیں۔",
        },
      },
      {
        t: "table",
        head: [
          { en: "Moment", ur: "موقع" },
          { en: "Sunnah Practice", ur: "سنت طریقہ" },
        ],
        rows: [
          [{ en: "Eating", ur: "کھانا" }, { en: "Say Bismillah, eat with the right hand, from what is nearest.", ur: "بسم اللہ کہو، دائیں ہاتھ سے، اپنے سامنے سے کھاؤ۔" }],
          [{ en: "Drinking", ur: "پینا" }, { en: "Sit down and drink in three breaths, saying Alhamdulillah.", ur: "بیٹھ کر تین سانس میں پیو اور الحمدللہ کہو۔" }],
          [{ en: "Sleeping", ur: "سونا" }, { en: "Sleep on the right side and recite the sleeping dua.", ur: "دائیں کروٹ سوؤ اور سونے کی دعا پڑھو۔" }],
          [{ en: "Waking", ur: "بیدار ہونا" }, { en: "Say Alhamdulillah for a new day of life.", ur: "نئی زندگی پر الحمدللہ کہو۔" }],
          [{ en: "Entering home", ur: "گھر آنا" }, { en: "Say Bismillah and greet the family with Salam.", ur: "بسم اللہ کہو اور گھر والوں کو سلام کرو۔" }],
        ],
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 5376", ur: "صحیح البخاری ٥٣٧٦" },
        text: {
          en: "The Prophet ﷺ told Umar ibn Abi Salamah: “Young boy, say Bismillah, eat with your right hand, and eat from what is next to you.”",
          ur: "نبی ﷺ نے عمر بن ابی سلمہؓ سے فرمایا: ’’بیٹا! بسم اللہ کہو، دائیں ہاتھ سے کھاؤ اور اپنے سامنے سے کھاؤ۔‘‘",
        },
      },
      {
        t: "apply",
        items: [
          { en: "Sit down for every drink of water today.", ur: "آج ہر بار بیٹھ کر پانی پیو۔" },
          { en: "Say the sleeping dua before bed tonight.", ur: "آج رات سونے کی دعا پڑھو۔" },
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "2.2",
    quiz: {
      id: "q2.2",
      title: { en: "Quiz — Islamic Etiquettes", ur: "سوالات — اسلامی آداب" },
      questions: [
        {
          type: "mcq",
          q: { en: "We should eat with which hand?", ur: "ہمیں کس ہاتھ سے کھانا چاہیے؟" },
          options: [
            { en: "Left", ur: "بایاں" },
            { en: "Right", ur: "دایاں" },
            { en: "Both", ur: "دونوں" },
            { en: "Any", ur: "کوئی بھی" },
          ],
          answer: 1,
        },
        {
          type: "mcq",
          q: { en: "Water should be drunk in how many breaths?", ur: "پانی کتنے سانس میں پینا چاہیے؟" },
          options: [
            { en: "One", ur: "ایک" },
            { en: "Two", ur: "دو" },
            { en: "Three", ur: "تین" },
            { en: "Five", ur: "پانچ" },
          ],
          answer: 2,
        },
        { type: "tf", q: { en: "It is Sunnah to sleep on the right side.", ur: "دائیں کروٹ سونا سنت ہے۔" }, answer: true },
        { type: "tf", q: { en: "We enter the home silently without Salam.", ur: "گھر میں بغیر سلام کے خاموشی سے داخل ہونا چاہیے۔" }, answer: false },
        {
          type: "fill",
          q: { en: "Before eating we say ______.", ur: "کھانے سے پہلے ہم ______ کہتے ہیں۔" },
          answer: { en: "bismillah", ur: "بسم اللہ" },
        },
      ],
    },
  },
];

const c2t3: Page[] = [
  {
    kind: "content",
    topic: "2.3",
    title: { en: "2.3 Character in Action — the Sahaba", ur: "٢.٣ اخلاق عمل میں — صحابہ کرام" },
    blocks: [
      {
        t: "img",
        src: architecture,
        side: "right",
        alt: { en: "Historic Islamic courtyard with fountains", ur: "تاریخی اسلامی صحن اور فوارے" },
      },
      {
        t: "list",
        items: [
          {
            en: "Abu Bakr (R.A) — Honesty: he was named As-Siddiq, the truthful one, because he believed the truth instantly and never coloured a word.",
            ur: "ابوبکرؓ — سچائی: آپؓ کو الصدیق کہا گیا کیونکہ آپؓ نے سچ کو فوراً تسلیم کیا اور کبھی بات نہ بدلی۔",
          },
          {
            en: "Umar (R.A) — Justice: as leader he walked the streets at night to find hungry families and carried the flour sack himself.",
            ur: "عمرؓ — انصاف: بحیثیت خلیفہ رات کو گلیوں میں پھرتے، بھوکے گھرانے ڈھونڈتے اور آٹے کی بوری خود اٹھاتے۔",
          },
          {
            en: "Uthman (R.A) — Generosity: he bought the well of Rumah and gave its sweet water free to all of Madinah.",
            ur: "عثمانؓ — سخاوت: آپؓ نے بئر رومہ خرید کر اُس کا میٹھا پانی پورے مدینہ کے لیے مفت کر دیا۔",
          },
          {
            en: "Ali (R.A) — Bravery: brave in battle, and braver still in forgiving an enemy when anger rose in his heart.",
            ur: "علیؓ — بہادری: میدان میں بہادر، اور اُس سے بڑھ کر بہادر جب غصے کے وقت دشمن کو معاف کیا۔",
          },
        ],
      },
      {
        t: "story",
        title: { en: "The Well of Rumah", ur: "بئر رومہ کا کنواں" },
        text: {
          en: "In Madinah there was only one well of sweet water, and its owner sold every bucket. The Prophet ﷺ said whoever buys it for the Muslims will have Paradise. Uthman (R.A) bought it with his own wealth and announced: “This water is free for every person and every animal.” Children ran with buckets, laughing, and thanked Allah.",
          ur: "مدینہ میں میٹھے پانی کا صرف ایک کنواں تھا اور اُس کا مالک ہر ڈول بیچتا تھا۔ نبی ﷺ نے فرمایا: جو اسے مسلمانوں کے لیے خریدے اُس کے لیے جنت ہے۔ حضرت عثمانؓ نے اپنے مال سے خرید کر اعلان کیا: ’’یہ پانی ہر انسان اور ہر جانور کے لیے مفت ہے۔‘‘ بچے ڈول لے کر ہنستے دوڑے اور اللہ کا شکر ادا کیا۔",
        },
      },
      {
        t: "apply",
        items: [
          { en: "Give something you love to someone who needs it.", ur: "اپنی پسندیدہ چیز کسی ضرورت مند کو دو۔" },
          { en: "Be fair when dividing food or turns in a game.", ur: "کھانا بانٹتے یا کھیل میں باری دیتے وقت انصاف کرو۔" },
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "2.3",
    quiz: {
      id: "q2.3",
      title: { en: "Quiz — Stories of the Sahaba", ur: "سوالات — صحابہ کی کہانیاں" },
      questions: [
        {
          type: "mcq",
          q: { en: "Who was called As-Siddiq?", ur: "الصدیق کس کو کہا گیا؟" },
          options: [
            { en: "Abu Bakr (R.A)", ur: "ابوبکرؓ" },
            { en: "Umar (R.A)", ur: "عمرؓ" },
            { en: "Uthman (R.A)", ur: "عثمانؓ" },
            { en: "Ali (R.A)", ur: "علیؓ" },
          ],
          answer: 0,
        },
        {
          type: "mcq",
          q: { en: "Who bought the well of Rumah for the Muslims?", ur: "بئر رومہ مسلمانوں کے لیے کس نے خریدا؟" },
          options: [
            { en: "Ali (R.A)", ur: "علیؓ" },
            { en: "Uthman (R.A)", ur: "عثمانؓ" },
            { en: "Umar (R.A)", ur: "عمرؓ" },
            { en: "Bilal (R.A)", ur: "بلالؓ" },
          ],
          answer: 1,
        },
        { type: "tf", q: { en: "Umar (R.A) is remembered for his justice.", ur: "حضرت عمرؓ اپنے انصاف کے لیے مشہور ہیں۔" }, answer: true },
        { type: "tf", q: { en: "Ali (R.A) was known for being fearful in battle.", ur: "حضرت علیؓ میدان میں بزدلی کے لیے مشہور تھے۔" }, answer: false },
        {
          type: "fill",
          q: { en: "Uthman (R.A) is famous for his ______ (giving to others).", ur: "حضرت عثمانؓ اپنی ______ کے لیے مشہور ہیں۔" },
          answer: { en: "generosity", ur: "سخاوت" },
        },
      ],
    },
  },
];

const c3t1: Page[] = [
  {
    kind: "content",
    topic: "3.1",
    title: { en: "3.1 Salah — The Pillar of Faith", ur: "٣.١ نماز — ایمان کا ستون" },
    blocks: [
      {
        t: "img",
        src: wudu,
        side: "left",
        alt: { en: "Illustrated steps of making wudu", ur: "وضو کے مراحل کی تصویریں" },
      },
      {
        t: "p",
        text: {
          en: "Salah is the second pillar of Islam and the first deed we will be asked about on the Day of Judgement. Five times a day we stand before Allah: Fajr at dawn, Zuhr at midday, Asr in the afternoon, Maghrib after sunset, and Isha at night. Before Salah we make wudu so that the body is clean while the heart turns to Allah.",
          ur: "نماز اسلام کا دوسرا ستون ہے اور قیامت کے دن سب سے پہلے اسی کا حساب ہو گا۔ دن میں پانچ بار ہم اللہ کے سامنے کھڑے ہوتے ہیں: فجر صبح، ظہر دوپہر، عصر سہ پہر، مغرب غروبِ آفتاب کے بعد، اور عشاء رات کو۔ نماز سے پہلے وضو کرتے ہیں تاکہ بدن پاک ہو اور دل اللہ کی طرف متوجہ ہو۔",
        },
      },
      { t: "h", text: { en: "Steps of Wudu", ur: "وضو کے مراحل" } },
      {
        t: "list",
        items: [
          { en: "1. Say Bismillah and wash both hands three times.", ur: "١۔ بسم اللہ کہہ کر دونوں ہاتھ تین بار دھوؤ۔" },
          { en: "2. Rinse the mouth three times, then the nose three times.", ur: "٢۔ تین بار کلی کرو، پھر تین بار ناک میں پانی ڈالو۔" },
          { en: "3. Wash the face three times.", ur: "٣۔ چہرہ تین بار دھوؤ۔" },
          { en: "4. Wash the arms to the elbows, right then left, three times.", ur: "٤۔ کہنیوں تک بازو، پہلے دایاں پھر بایاں، تین بار دھوؤ۔" },
          { en: "5. Wipe the head once, and the ears.", ur: "٥۔ سر کا مسح ایک بار کرو، اور کانوں کا بھی۔" },
          { en: "6. Wash the feet to the ankles, right then left, three times.", ur: "٦۔ ٹخنوں تک پاؤں، پہلے دایاں پھر بایاں، تین بار دھوؤ۔" },
        ],
      },
      {
        t: "table",
        head: [
          { en: "Prayer", ur: "نماز" },
          { en: "Fard Rak'ahs", ur: "فرض رکعتیں" },
        ],
        rows: [
          [{ en: "Fajr", ur: "فجر" }, { en: "2", ur: "٢" }],
          [{ en: "Zuhr", ur: "ظہر" }, { en: "4", ur: "٤" }],
          [{ en: "Asr", ur: "عصر" }, { en: "4", ur: "٤" }],
          [{ en: "Maghrib", ur: "مغرب" }, { en: "3", ur: "٣" }],
          [{ en: "Isha", ur: "عشاء" }, { en: "4", ur: "٤" }],
        ],
      },
      {
        t: "ayah",
        ar: "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ",
        ref: { en: "Surah Al-Baqarah 2:43", ur: "سورۃ البقرہ ٢:٤٣" },
        text: { en: "“And establish prayer and give zakat.”", ur: "’’اور نماز قائم کرو اور زکوٰۃ دو۔‘‘" },
      },
      {
        t: "hadith",
        ref: { en: "Sunan Abi Dawud 495", ur: "سنن ابی داؤد ٤٩٥" },
        text: {
          en: "“Teach your children to pray when they are seven years old.”",
          ur: "’’اپنے بچوں کو سات سال کی عمر میں نماز سکھاؤ۔‘‘",
        },
      },
    ],
  },
  {
    kind: "quiz",
    topic: "3.1",
    quiz: {
      id: "q3.1",
      title: { en: "Quiz — Salah & Wudu", ur: "سوالات — نماز اور وضو" },
      questions: [
        {
          type: "mcq",
          q: { en: "How many fard prayers are there in a day?", ur: "دن میں کتنی فرض نمازیں ہیں؟" },
          options: [
            { en: "Three", ur: "تین" },
            { en: "Four", ur: "چار" },
            { en: "Five", ur: "پانچ" },
            { en: "Seven", ur: "سات" },
          ],
          answer: 2,
        },
        {
          type: "mcq",
          q: { en: "How many fard rak'ahs does Maghrib have?", ur: "مغرب کی فرض رکعتیں کتنی ہیں؟" },
          options: [
            { en: "2", ur: "٢" },
            { en: "3", ur: "٣" },
            { en: "4", ur: "٤" },
            { en: "5", ur: "٥" },
          ],
          answer: 1,
        },
        { type: "tf", q: { en: "In wudu we wash the face three times.", ur: "وضو میں چہرہ تین بار دھویا جاتا ہے۔" }, answer: true },
        { type: "tf", q: { en: "Wudu is not needed before Salah.", ur: "نماز سے پہلے وضو ضروری نہیں۔" }, answer: false },
        {
          type: "fill",
          q: { en: "The first prayer of the day is ______.", ur: "دن کی پہلی نماز ______ ہے۔" },
          answer: { en: "fajr", ur: "فجر" },
        },
        {
          type: "mcq",
          q: { en: "In wudu, the head is:", ur: "وضو میں سر کا:" },
          options: [
            { en: "Wiped once", ur: "ایک بار مسح ہوتا ہے" },
            { en: "Washed five times", ur: "پانچ بار دھویا جاتا ہے" },
            { en: "Not touched", ur: "کچھ نہیں ہوتا" },
            { en: "Dried with a towel", ur: "تولیے سے خشک ہوتا ہے" },
          ],
          answer: 0,
        },
      ],
    },
  },
];

const c3t2: Page[] = [
  {
    kind: "content",
    topic: "3.2",
    title: { en: "3.2 Sawm & Zakat — Fasting and Charity", ur: "٣.٢ روزہ اور زکوٰۃ" },
    blocks: [
      {
        t: "img",
        src: ramadan,
        side: "right",
        alt: { en: "Ramadan crescent above a mosque and a charity drive", ur: "مسجد کے اوپر رمضان کا چاند اور خیراتی سرگرمی" },
      },
      {
        t: "p",
        text: {
          en: "Ramadan is the month of the Quran. Adults fast from Suhoor before dawn until Iftar at sunset. Fasting teaches self-discipline: if we can leave halal food for Allah, we can surely leave anger, bad words and laziness. Children begin with short practice fasts and grow stronger each year.",
          ur: "رمضان قرآن کا مہینہ ہے۔ بڑے لوگ صبح صادق سے پہلے سحری سے لے کر غروبِ آفتاب پر افطار تک روزہ رکھتے ہیں۔ روزہ ضبطِ نفس سکھاتا ہے: اگر ہم اللہ کے لیے حلال کھانا چھوڑ سکتے ہیں تو غصہ، بری بات اور سستی بھی ضرور چھوڑ سکتے ہیں۔ بچے چھوٹے روزوں سے مشق شروع کرتے ہیں اور ہر سال مضبوط ہوتے ہیں۔",
        },
      },
      {
        t: "p",
        text: {
          en: "Zakat is the fourth pillar: each year a wealthy Muslim gives 2.5% of their saved wealth to the poor. It is not a favour — it is the right of the needy. Zakat feeds families, builds wells and sends children to school, so that no one in the community is left hungry.",
          ur: "زکوٰۃ چوتھا ستون ہے: صاحبِ نصاب مسلمان ہر سال اپنی جمع پونجی کا ڈھائی فیصد غریبوں کو دیتا ہے۔ یہ احسان نہیں — یہ محتاج کا حق ہے۔ زکوٰۃ گھروں کا کھانا، کنوؤں کی تعمیر اور بچوں کی تعلیم بنتی ہے تاکہ معاشرے میں کوئی بھوکا نہ رہے۔",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 6, Riyad as-Salihin 121", ur: "صحیح البخاری ٦، ریاض الصالحین ١٢١" },
        text: {
          en: "“The Prophet ﷺ was the most generous of people, and he was most generous in Ramadan.”",
          ur: "’’نبی ﷺ سب لوگوں سے زیادہ سخی تھے، اور رمضان میں آپ ﷺ کی سخاوت اور بڑھ جاتی تھی۔‘‘",
        },
      },
      {
        t: "apply",
        items: [
          { en: "Share your snack with a friend who has none.", ur: "اپنا کھانا اُس دوست سے بانٹو جس کے پاس نہ ہو۔" },
          { en: "Keep a charity box at home and fill it weekly.", ur: "گھر میں صدقہ باکس رکھو اور ہفتہ وار بھرو۔" },
          { en: "Practise one short fast with your family's permission.", ur: "گھر والوں کی اجازت سے ایک چھوٹا روزہ رکھو۔" },
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "3.2",
    quiz: {
      id: "q3.2",
      title: { en: "Quiz — Sawm & Zakat", ur: "سوالات — روزہ اور زکوٰۃ" },
      questions: [
        {
          type: "mcq",
          q: { en: "The meal before dawn in Ramadan is called:", ur: "رمضان میں صبح سے پہلے کے کھانے کو کہتے ہیں:" },
          options: [
            { en: "Iftar", ur: "افطار" },
            { en: "Suhoor", ur: "سحری" },
            { en: "Zakat", ur: "زکوٰۃ" },
            { en: "Sadaqah", ur: "صدقہ" },
          ],
          answer: 1,
        },
        {
          type: "mcq",
          q: { en: "Zakat is usually what portion of saved wealth?", ur: "زکوٰۃ عام طور پر جمع مال کا کتنا حصہ ہے؟" },
          options: [
            { en: "2.5%", ur: "٢.٥٪" },
            { en: "10%", ur: "١٠٪" },
            { en: "25%", ur: "٢٥٪" },
            { en: "50%", ur: "٥٠٪" },
          ],
          answer: 0,
        },
        { type: "tf", q: { en: "Fasting teaches us self-discipline.", ur: "روزہ ہمیں ضبطِ نفس سکھاتا ہے۔" }, answer: true },
        { type: "tf", q: { en: "Zakat is a favour, not a right of the poor.", ur: "زکوٰۃ احسان ہے، غریب کا حق نہیں۔" }, answer: false },
        {
          type: "fill",
          q: { en: "Breaking the fast at sunset is called ______.", ur: "غروبِ آفتاب پر روزہ کھولنا ______ کہلاتا ہے۔" },
          answer: { en: "iftar", ur: "افطار" },
        },
      ],
    },
  },
];

const c3t3: Page[] = [
  {
    kind: "content",
    topic: "3.3",
    title: { en: "3.3 All About the Holy Quran", ur: "٣.٣ قرآن مجید کے بارے میں" },
    blocks: [
      {
        t: "img",
        src: quran,
        side: "left",
        alt: { en: "An open illuminated Quran on a wooden stand", ur: "لکڑی کی رحل پر کھلا ہوا مزین قرآن" },
      },
      {
        t: "list",
        items: [
          { en: "Surah — a chapter of the Quran. The Quran is divided into 114 surahs, from Al-Fatihah to An-Nas.", ur: "سورۃ — قرآن کا باب۔ قرآن ١١٤ سورتوں میں تقسیم ہے، الفاتحہ سے الناس تک۔" },
          { en: "Ayah — a single verse or sentence of a surah; a sign from Allah.", ur: "آیت — سورۃ کا ایک جملہ یا فقرہ؛ اللہ کی ایک نشانی۔" },
          { en: "Ruku — a section of connected verses, often marked with ع in South Asian mushafs. It helps organise recitation; the marker does not require you to bow.", ur: "رکوع — متعلقہ آیات کا ایک حصہ، جسے برصغیر کے مصاحف میں ع سے نشان زد کیا جاتا ہے۔ یہ تلاوت کی ترتیب میں مدد دیتا ہے؛ اس نشان پر رکوع کرنا لازم نہیں۔" },
          { en: "Manzil — one of 7 traditional reading portions, so a reader can complete the whole Quran in one week.", ur: "منزل — سات روایتی حصوں میں سے ایک، تاکہ قاری ایک ہفتے میں پورا قرآن مکمل کر سکے۔" },
        ],
      },
      {
        t: "table",
        head: [
          { en: "Item", ur: "چیز" },
          { en: "English Number", ur: "انگریزی عدد" },
          { en: "Arabic Number", ur: "عربی عدد" },
        ],
        rows: [
          [{ en: "Surahs", ur: "سورتیں" }, { en: "114", ur: "114" }, { en: "١١٤", ur: "١١٤" }],
          [{ en: "Rukus", ur: "رکوع" }, { en: "558 (common Indo-Pak division; editions vary)", ur: "٥٥٨ (عام برصغیری تقسیم؛ نسخوں میں فرق ہو سکتا ہے)" }, { en: "٥٥٨", ur: "٥٥٨" }],
          [{ en: "Manzils", ur: "منزلیں" }, { en: "7", ur: "7" }, { en: "٧", ur: "٧" }],
          [{ en: "Ayahs", ur: "آیات" }, { en: "6236 (common Kufan numbering)", ur: "٦٢٣٦ (معروف کوفی شمار)" }, { en: "٦٢٣٦", ur: "٦٢٣٦" }],
        ],
      },
    ],
  },
  {
    kind: "content",
    topic: "3.3",
    title: { en: "3.3 Arabic Counting Exercise", ur: "٣.٣ عربی گنتی کی مشق" },
    blocks: [
      {
        t: "p",
        text: {
          en: "Arabic digits are written from left to right just like English digits. Trace each shape slowly with your finger, then copy it five times in your notebook.",
          ur: "عربی ہندسے انگریزی کی طرح بائیں سے دائیں لکھے جاتے ہیں۔ ہر شکل پر انگلی سے آہستہ نشان لگاؤ، پھر اپنی کاپی میں پانچ بار لکھو۔",
        },
      },
      {
        t: "table",
        head: [
          { en: "Arabic", ur: "عربی" },
          { en: "Digit", ur: "ہندسہ" },
          { en: "Word", ur: "لفظ" },
        ],
        rows: [
          [{ en: "٠", ur: "٠" }, { en: "0", ur: "0" }, { en: "Zero", ur: "صفر" }],
          [{ en: "١", ur: "١" }, { en: "1", ur: "1" }, { en: "One", ur: "واحد" }],
          [{ en: "٢", ur: "٢" }, { en: "2", ur: "2" }, { en: "Two", ur: "اثنان" }],
          [{ en: "٣", ur: "٣" }, { en: "3", ur: "3" }, { en: "Three", ur: "ثلاثہ" }],
          [{ en: "٤", ur: "٤" }, { en: "4", ur: "4" }, { en: "Four", ur: "اربعہ" }],
          [{ en: "٥", ur: "٥" }, { en: "5", ur: "5" }, { en: "Five", ur: "خمسہ" }],
          [{ en: "٦", ur: "٦" }, { en: "6", ur: "6" }, { en: "Six", ur: "ستہ" }],
          [{ en: "٧", ur: "٧" }, { en: "7", ur: "7" }, { en: "Seven", ur: "سبعہ" }],
          [{ en: "٨", ur: "٨" }, { en: "8", ur: "8" }, { en: "Eight", ur: "ثمانیہ" }],
          [{ en: "٩", ur: "٩" }, { en: "9", ur: "9" }, { en: "Nine", ur: "تسعہ" }],
        ],
      },
      {
        t: "apply",
        items: [
          { en: "Write today's date using Arabic digits.", ur: "آج کی تاریخ عربی ہندسوں میں لکھو۔" },
          { en: "Find the ruku number on a page of the Quran.", ur: "قرآن کے کسی صفحے پر رکوع کا نمبر تلاش کرو۔" },
        ],
      },
    ],
  },
  {
    kind: "quiz",
    topic: "3.3",
    quiz: {
      id: "q3.3",
      title: { en: "Quiz — The Quran & Arabic Numbers", ur: "سوالات — قرآن اور عربی اعداد" },
      questions: [
        {
          type: "mcq",
          q: { en: "How many surahs are in the Quran?", ur: "قرآن میں کتنی سورتیں ہیں؟" },
          options: [
            { en: "104", ur: "١٠٤" },
            { en: "114", ur: "١١٤" },
            { en: "124", ur: "١٢٤" },
            { en: "144", ur: "١٤٤" },
          ],
          answer: 1,
        },
        {
          type: "mcq",
          q: { en: "How many manzils are there?", ur: "منزلیں کتنی ہیں؟" },
          options: [
            { en: "5", ur: "٥" },
            { en: "7", ur: "٧" },
            { en: "30", ur: "٣٠" },
            { en: "40", ur: "٤٠" },
          ],
          answer: 1,
        },
        {
          type: "mcq",
          q: { en: "The total number of ayahs is:", ur: "کل آیات کی تعداد ہے:" },
          options: [
            { en: "5236", ur: "٥٢٣٦" },
            { en: "6236", ur: "٦٢٣٦" },
            { en: "6666", ur: "٦٦٦٦" },
            { en: "558", ur: "٥٥٨" },
          ],
          answer: 1,
        },
        { type: "tf", q: { en: "There are 558 rukus in the Quran.", ur: "قرآن میں ٥٥٨ رکوع ہیں۔" }, answer: true },
        { type: "tf", q: { en: "A Manzil is a single verse of the Quran.", ur: "منزل قرآن کی ایک آیت کو کہتے ہیں۔" }, answer: false },
        {
          type: "fill",
          q: { en: "The Arabic digit ٧ means ______ in English numbers.", ur: "عربی ہندسہ ٧ کا مطلب ______ ہے۔" },
          answer: { en: "7", ur: "7" },
        },
        {
          type: "fill",
          q: { en: "A chapter of the Quran is called a ______.", ur: "قرآن کے باب کو ______ کہتے ہیں۔" },
          answer: { en: "surah", ur: "سورۃ" },
        },
      ],
    },
  },
];

export const chapters = [
  {
    id: "1",
    title: { en: "Chapter 1 — Fundamentals of Faith & Divine Gratitude", ur: "باب ١ — ایمان کی بنیادیں اور شکرِ الٰہی" },
    topics: [
      { id: "1.1", title: { en: "1.1 Who is Allah?", ur: "١.١ اللہ کون ہے؟" } },
      { id: "1.2", title: { en: "1.2 Knowing Prophet Muhammad ﷺ", ur: "١.٢ نبی کریم ﷺ کی پہچان" } },
      { id: "1.3", title: { en: "1.3 The Five Pillars of Islam", ur: "١.٣ اسلام کے پانچ ارکان" } },
    ],
  },
  {
    id: "2",
    title: { en: "Chapter 2 — The Character of a Young Muslim", ur: "باب ٢ — مسلمان بچے کا کردار" },
    topics: [
      { id: "2.1", title: { en: "2.1 A Day in the Life of a Young Muslim", ur: "٢.١ ایک مسلمان بچے کا دن" } },
      { id: "2.2", title: { en: "2.2 Basic Islamic Etiquettes", ur: "٢.٢ بنیادی اسلامی آداب" } },
      { id: "2.3", title: { en: "2.3 Character in Action — the Sahaba", ur: "٢.٣ اخلاق عمل میں — صحابہ کرام" } },
    ],
  },
  {
    id: "3",
    title: { en: "Chapter 3 — Pillars of Worship (Ibadat)", ur: "باب ٣ — عبادات کے ارکان" },
    topics: [
      { id: "3.1", title: { en: "3.1 Salah — The Pillar of Faith", ur: "٣.١ نماز — ایمان کا ستون" } },
      { id: "3.2", title: { en: "3.2 Sawm & Zakat", ur: "٣.٢ روزہ اور زکوٰۃ" } },
      { id: "3.3", title: { en: "3.3 The Holy Quran & Arabic Counting", ur: "٣.٣ قرآن مجید اور عربی گنتی" } },
    ],
  },
  { ...rabiChapter, topics: [...rabiChapter.topics, ...extraRabiTopics] },
  namazChapter,
];

const lessons = (items: Page[]) => items.filter(p => p.kind !== "quiz");
const chapterExercise = (chapter: string): Page[] => [
  { kind: "exercise", chapter, part: "mcq" },
  { kind: "exercise", chapter, part: "short" },
];
export const pages: Page[] = [
  { kind: "cover" }, { kind: "toc" },
  ...lessons([...c1t1, ...c1t2, ...c1t3]), ...chapterExercise("1"),
  ...lessons([...c2t1, ...c2t2, ...c2t3]), ...chapterExercise("2"),
  ...lessons([...c3t1, ...c3t2, ...c3t3]),
  { kind: "practice", topic: "3.3", title: { en: "3.3 Arabic Numbers & Tracing Slate", ur: "٣.٣ عربی اعداد اور لکھنے کی مشق" } },
  ...quranGuidePages, ...chapterExercise("3"),
  ...lessons(rabiPages), ...extraRabiPages, ...chapterExercise("4"),
  ...namazPages, ...chapterExercise("5"),
  { kind: "certificate" }, { kind: "back" },
];

export function topicPageIndex(topicId: string) {
  return pages.findIndex((p) => ("topic" in p) && p.topic === topicId);
}
