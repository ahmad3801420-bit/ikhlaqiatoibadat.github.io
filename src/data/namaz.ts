import type { Bi, Page } from "./book";
import wudu from "@/assets/wudu.jpg";
import dawnMadinah from "@/assets/dawn-madinah.jpg";
import architecture from "@/assets/architecture.jpg";
import childrenMadinah from "@/assets/children-madinah.jpg";
import lanternBook from "@/assets/lantern-book.jpg";
import { namazStoryPages, namazStoryTopics } from "./namaz-stories";

export const namazChapter = {
  id: "5",
  title: {
    en: "Chapter 5 — Namaz (Salah): Complete Guide",
    ur: "باب ٥ — نماز (صلوٰۃ): مکمل رہنمائی",
  },
  topics: [
    { id: "5.1", title: { en: "5.1 Honest Talk: Why Pray Even If I Don’t Feel Like It?", ur: "٥.١ دل سے بات: دل نہ بھی کرے تو نماز کیوں پڑھوں؟" } },
    { id: "5.2", title: { en: "5.2 The Serious Warning: Sin of Missing Even One Namaz", ur: "٥.٢ بڑا انتباہ: ایک نماز چھوڑنے کا کتنا بڑا گناہ ہے؟" } },
    { id: "5.3", title: { en: "5.3 “No Time at School! No Prayer Room!” — Every Excuse Answered", ur: "٥.٣ ”اسکول میں وقت نہیں، کمرہ نہیں!“ — ہر بہانے کا جواب" } },
    ...namazStoryTopics,
    { id: "5.10", title: { en: "5.10 What is Namaz & Why Do We Pray?", ur: "٥.١٠ نماز کیا ہے اور ہم کیوں پڑھتے ہیں؟" } },
    { id: "5.11", title: { en: "5.11 The Five Daily Prayers & Their Times", ur: "٥.١١ پانچ وقت کی نمازیں اور اُن کے اوقات" } },
    { id: "5.12", title: { en: "5.12 Conditions Before Namaz (Shurut)", ur: "٥.١٢ نماز کی شرائط (نماز سے پہلے کی تیاریاں)" } },
    { id: "5.13", title: { en: "5.13 Wudu — Complete Step-by-Step Guide", ur: "٥.١٣ وضو کا مکمل اور درست طریقہ" } },
    { id: "5.14", title: { en: "5.14 Adhan & Iqamah — The Call to Prayer", ur: "٥.١٤ اذان اور اقامت — نماز کی پکار" } },
    { id: "5.15", title: { en: "5.15 Rak‘ahs of All Five Daily Prayers", ur: "٥.١٥ پانچوں نمازوں کی رکعتیں" } },
    { id: "5.16", title: { en: "5.16 How to Perform One Complete Rak‘ah", ur: "٥.١٦ ایک مکمل رکعت ادا کرنے کا طریقہ" } },
    { id: "5.17", title: { en: "5.17 Words & Meanings Recited in Namaz", ur: "٥.١٧ نماز کے الفاظ اور اُن کے معنی" } },
    { id: "5.18", title: { en: "5.18 Jama‘ah, Masjid Manners & Jumu‘ah", ur: "٥.١٨ باجماعت نماز، مسجد کے آداب اور جمعہ" } },
    { id: "5.19", title: { en: "5.19 Khushu‘ (Focus), Mistakes & Daily Practice", ur: "٥.١٩ خشوع، عام غلطیاں اور روزانہ کی مشق" } },
  ] as { id: string; title: Bi }[],
};

export const namazPages: Page[] = [
  /* -------------------------------- 5.1 -------------------------------- */
  {
    kind: "content",
    topic: "5.1",
    title: {
      en: "5.1 Honest Talk: Why Pray Even If I Don’t Feel Like It?",
      ur: "٥.١ دل سے بات: دل نہ بھی کرے تو نماز کیوں پڑھوں؟",
    },
    blocks: [
      { t: "h", text: { en: "Pause for One Minute and Think Honestly", ur: "ایک منٹ رُک کر سچے دل سے سوچو" } },
      {
        t: "img",
        src: childrenMadinah,
        side: "right",
        alt: {
          en: "A young learner reflecting thoughtfully on faith and daily prayer",
          ur: "ایمان اور نماز کے بارے میں غور کرتا ہوا بچہ",
        },
      },
      {
        t: "p",
        text: {
          en: "Let us talk like honest friends. Sometimes a child does not pray at all. When the Adhan rings, they walk away from the prayer mat. They feel heavy, lazy, bored, or think: “I am young, I have lots of time later,” or “Why do I have to stop playing five times a day?” If you have ever felt like that, pause right here — this lesson is written especially for your heart.",
          ur: "آؤ آج ایک سچے دوست کی طرح دل کی بات کریں۔ کبھی کبھی ایک بچہ بالکل نماز نہیں پڑھتا۔ جب اذان ہوتی ہے تو وہ جائے نماز سے دور بھاگتا ہے۔ اُسے سستی یا بوجھ محسوس ہوتا ہے، یا وہ سوچتا ہے: ’’ابھی تو میں چھوٹا ہوں، بعد میں پڑھ لوں گا‘‘ یا ’’دن میں پانچ بار کھیل کیوں روکوں؟‘‘ اگر تم نے بھی کبھی ایسا سوچا ہے تو یہ سبق خاص طور پر تمہارے دل کے لیے لکھا گیا ہے۔",
        },
      },
      {
        t: "p",
        text: {
          en: "Think about simple maths! Allah gave you 24 hours every single day — that is 1,440 minutes! He gave you eyes to see colours, ears to hear your mother’s voice, legs to run, food to eat, and a home to sleep in. If a kind friend lent you 1,440 coins and only asked for 30 coins back to say thank you, would you refuse? Five Fard prayers together take only about 25 to 35 minutes a day! Keeping all 1,440 minutes for yourself while refusing Allah even a few minutes is unfair to the One who gave you everything.",
          ur: "ذرا آسان سا حساب لگاؤ! اللہ نے تمہیں ہر دن 24 گھنٹے دیے ہیں — یعنی پورے 1,440 منٹ! اُس نے دیکھنے کو آنکھیں، ماں کی آواز سننے کو کان، دوڑنے کو پاؤں، کھانے کو رزق اور رہنے کو گھر دیا۔ اگر کوئی مہربان تمہیں 1,440 سکے دے اور شکریے کے لیے صرف 30 سکے مانگے، تو کیا تم انکار کرو گے؟ پانچوں فرض نمازیں ملا کر دن میں صرف 25 سے 35 منٹ لیتی ہیں! پورے 1,440 منٹ اپنے لیے رکھ کر اللہ کے لیے چند منٹ بھی نہ نکالنا کیا صحیح بات ہے؟",
        },
      },
      {
        t: "table",
        head: [
          { en: "When I Stay Far from Namaz", ur: "جب میں نماز سے دور رہتا ہوں" },
          { en: "When I Pray Namaz Daily", ur: "جب میں روزانہ نماز پڑھتا ہوں" },
        ],
        rows: [
          [
            { en: "Heart feels restless, heavy, and secretly guilty.", ur: "دل بے چین، بوجھل اور اندر ہی اندر شرمندہ رہتا ہے۔" },
            { en: "Heart feels calm, light, happy, and safe with Allah.", ur: "دل ہلکا، خوش، پُرسکون اور اللہ کے سائے میں محفوظ رہتا ہے۔" },
          ],
          [
            { en: "Anger, jealousy, bad words, and laziness grow stronger.", ur: "غصہ، ضد، سستی اور بُری عادتیں بڑھنے لگتی ہیں۔" },
            { en: "Patience, respect, honesty, and good focus grow in school & home.", ur: "صبر، ادب، سچائی اور پڑھائی میں توجہ بڑھتی ہے۔" },
          ],
          [
            { en: "Shaytan whispers: “Leave it today, pray tomorrow!”", ur: "شیطان کہتا ہے: ’’آج چھوڑ دو، کل پڑھ لینا!‘‘" },
            { en: "Allah protects you and rewards every single step to the mat.", ur: "اللہ حفاظت فرماتا ہے اور ہر قدم پر بے شمار نیکیاں لکھتا ہے۔" },
          ],
        ],
      },
      {
        t: "ayah",
        ar: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        ref: { en: "Surah Ar-Ra‘d 13:28", ur: "سورۃ الرعد ١٣:٢٨" },
        text: {
          en: "“Surely, in the remembrance of Allah do hearts find true peace.”",
          ur: "’’خبردار! اللہ کی یاد ہی سے دلوں کو سچا سکون ملتا ہے۔‘‘",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 528; Sahih Muslim 667", ur: "صحیح البخاری ٥٢٨؛ صحیح مسلم ٦٦٧" },
        text: {
          en: "The Prophet ﷺ asked: “If a river flowed past the door of one of you and he bathed in it five times a day, would any dirt remain on him?” They said, “No dirt at all!” He ﷺ said: “That is the example of the five daily prayers — through them Allah washes away sins.”",
          ur: "نبی کریم ﷺ نے پوچھا: ’’اگر تم میں سے کسی کے دروازے کے سامنے نہر بہتی ہو اور وہ دن میں پانچ بار اس میں نہائے، تو کیا کوئی میل باقی رہے گا؟‘‘ صحابہؓ نے کہا: ’’بالکل نہیں!‘‘ آپ ﷺ نے فرمایا: ’’یہی مثال پانچوں نمازوں کی ہے — اللہ اِن سے گناہ دھو دیتا ہے۔‘‘",
        },
      },
      {
        t: "story",
        title: { en: "The Boy Who Waited for “Tomorrow”", ur: "وہ بچہ جو ”کل“ کا انتظار کرتا رہا" },
        text: {
          en: "Bilal loved cricket and mobile games. Every time his mother called him for prayer, he said, “Ammi, I will start from next Friday!” Next Friday came, and he said, “I will start when exams finish.” Exams finished, and he said, “Next Ramadan for sure!” One evening, a young cousin fell suddenly ill and passed away. Bilal sat silently on his bed crying — he suddenly realised no one holds a ticket for tomorrow. That very night he washed his face with wudu, stood on the prayer mat with trembling hands, and whispered, “O Allah, forgive me for running away. I am back today.” From that night, he never waited for tomorrow again.",
          ur: "بلال کو کرکٹ اور موبائل گیمز بہت پسند تھے۔ جب بھی امی نماز کے لیے بلاتیں تو کہتا: ’’امی، اگلے جمعہ سے پکا پڑھوں گا!‘‘ جمعہ آیا تو کہنے لگا: ’’امتحان ختم ہوں پھر پڑھوں گا۔‘‘ امتحان ختم ہوئے تو بولا: ’’رمضان سے شروع کروں گا!‘‘ ایک شام اُس کا ہم عمر کزن اچانک بیمار ہو کر دنیا سے چلا گیا۔ بلال خاموشی سے رو پڑا — اُسے احساس ہوا کہ ’’کل‘‘ کا وعدہ کسی کے پاس نہیں ہے۔ اُسی رات اُس نے وضو کیا، جائے نماز پر کھڑا ہوا اور روتے ہوئے کہا: ’’یا اللہ! میں بھاگتا رہا، مجھے معاف کر دے، آج میں واپس آ گیا ہوں۔‘‘ اُس دن کے بعد اُس نے پھر کبھی ’’کل‘‘ کا انتظار نہیں کیا۔",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Do not say “I will start next week.” Promise Allah one honest thing: “I will NOT miss the very next prayer!”",
            ur: "’’اگلے ہفتے سے‘‘ کہنا چھوڑ دو۔ آج اللہ سے سچا وعدہ کرو: ’’میں اگلی نماز ہرگز نہیں چھوڑوں گا!‘‘",
          },
        ],
      },
    ],
  },

  /* -------------------------------- 5.2 -------------------------------- */
  {
    kind: "content",
    topic: "5.2",
    title: {
      en: "5.2 The Serious Warning: Sin of Missing Even One Namaz",
      ur: "٥.٢ بڑا انتباہ: ایک نماز چھوڑنے کا کتنا بڑا گناہ ہے؟",
    },
    blocks: [
      { t: "h", text: { en: "Why Missing Salah Is Not a “Small Mistake”", ur: "نماز چھوڑنا کوئی ”چھوٹی غلطی“ نہیں ہے" } },
      {
        t: "p",
        text: {
          en: "Sometimes Shaytan tricks children into thinking: “So what if I skip one prayer? Allah is forgiving, I will just skip Zuhr or Asr today.” Listen carefully to the serious truth from the Quran and the Prophet ﷺ! Leaving a prayer on purpose is one of the BIGGEST sins in Islam — far more serious than losing money, failing a test, or upsetting a friend. Read these authentic warnings with an awake heart:",
          ur: "کبھی شیطان بچوں کے دل میں ڈالتا ہے: ’’ایک نماز چھوٹ جائے تو کیا ہوتا ہے؟ اللہ معاف کرنے والا ہے، آج ظہر یا عصر چھوڑ دو۔‘‘ قرآن اور نبی کریم ﷺ کی یہ سچی اور سخت تنبیہات غور سے پڑھو! جان بوجھ کر ایک بھی نماز چھوڑنا اسلام کے سب سے بڑے گناہوں میں سے ہے — پیسے کھونے یا امتحان میں فیل ہونے سے کہیں زیادہ بڑا نقصان۔ اِن سچے ارشادات کو جاگتے دل سے پڑھو:",
        },
      },
      {
        t: "table",
        head: [
          { en: "Authentic Source", ur: "قرآن و حدیث کا حوالہ" },
          { en: "The Serious Warning", ur: "سخت تنبیہ" },
        ],
        rows: [
          [
            { en: "Surah Al-Muddaththir 74:42–43", ur: "سورۃ المدثر ٧٤:٤٢–٤٣" },
            { en: "People in Hellfire (Saqar) will be asked: “What brought you here?” Their very first answer will be: “We were NOT among those who prayed!”", ur: "جہنم (سقر) والوں سے پوچھا جائے گا: ’’تمہیں یہاں کیا چیز لے آئی؟‘‘ اُن کا سب سے پہلا جواب ہوگا: ’’ہم نماز پڑھنے والوں میں سے نہ تھے!‘‘" },
          ],
          [
            { en: "Surah Maryam 19:59", ur: "سورۃ مریم ١٩:٥٩" },
            { en: "Those who neglected prayer and chased only desires “will soon meet great ruin (Ghayy)!”", ur: "جن لوگوں نے نمازوں کو ضائع کیا اور خواہشات کے پیچھے بھاگے، ’’وہ عنقریب ہلاکت اور بربادی (غیّ) کا سامنا کریں گے!‘‘" },
          ],
          [
            { en: "Sahih al-Bukhari 553 (Warning on Asr)", ur: "صحیح البخاری ٥٥٣ (عصر چھوڑنے کی تنبیہ)" },
            { en: "The Prophet ﷺ said: “Whoever misses the Asr prayer, it is as if he has lost his entire family AND all his wealth!”", ur: "نبی کریم ﷺ نے فرمایا: ’’جس کی عصر کی نماز چھوٹ گئی، گویا اُس کا پورا خاندان اور سارا مال و دولت لُٹ گیا!‘‘" },
          ],
          [
            { en: "Sunan at-Tirmidhi 413 (First Question)", ur: "سنن الترمذی ٤١٣ (قیامت کا پہلا سوال)" },
            { en: "On the Day of Judgement, the very FIRST deed checked will be Salah. If it is good, you succeed; if it is ruined, you suffer a terrible loss!", ur: "قیامت کے دن سب سے پہلا حساب نماز کا ہوگا! اگر نماز ٹھیک ہوئی تو کامیابی، ورنہ بہت بڑا نقصان اور خسارہ ہوگا!" },
          ],
          [
            { en: "Sahih Muslim 82", ur: "صحیح مسلم ٨٢" },
            { en: "The Prophet ﷺ warned: “Between a person and shirk/disbelief lies abandoning the prayer.”", ur: "نبی کریم ﷺ نے خبردار فرمایا: ’’بندے اور کفر و شرک کے درمیان فرق نماز چھوڑنا ہے۔‘‘" },
          ],
        ],
      },
      {
        t: "ayah",
        ar: "مَا سَلَكَكُمْ فِي سَقَرَ ۝ قَالُوا لَمْ نَكُ مِنَ الْمُصَلِّينَ",
        ref: { en: "Surah Al-Muddaththir 74:42–43", ur: "سورۃ المدثر ٧٤:٤٢–٤٣" },
        text: {
          en: "“What put you into Saqar (the Hellfire)? They will say: ‘We were not of those who prayed.’”",
          ur: "’’تمہیں کس چیز نے دوزخ (سقر) میں ڈالا؟ وہ کہیں گے: ہم نماز پڑھنے والوں میں سے نہیں تھے۔‘‘",
        },
      },
      {
        t: "p",
        text: {
          en: "STOP and picture what Sahih al-Bukhari 553 means: imagine coming home and discovering your family is gone and every single toy, book, coin and home you love is destroyed! How devastated would your heart feel? That is how terrifying missing just ONE single prayer (like Asr) is in the sight of Allah! Now ask yourself: is five more minutes of a video game, TV show, or sleep worth losing everything?",
          ur: "ایک لمحہ ٹھہر کر سوچو کہ بخاری کی حدیث کا مطلب کیا ہے: تصور کرو تم گھر آؤ اور دیکھو کہ سب گھر والے بچھڑ گئے اور تمہارا ہر کھلونا، کتاب اور گھر برباد ہو گیا! دل کو کتنا گہرا صدمہ ہوگا؟ اللہ کی نظر میں صرف ایک نماز (جیسے عصر) ضائع کرنا اتنا بڑا نقصان ہے! اب خود سے پوچھو: کیا پانچ منٹ مزید گیم کھیلنا، ٹی وی دیکھنا یا سونا اتنے بڑے نقصان کے لائق ہے؟",
        },
      },
      {
        t: "p",
        text: {
          en: "AND NEVER LOSE HOPE! Allah warns us because He loves us and wants to save us from the Fire — NOT to make us despair! If you missed prayers in the past, Allah’s door of forgiveness is WIDE open right this second. Say “Astaghfirullah,” make a firm promise never to skip on purpose again, and start praying today. Allah says in Surah Az-Zumar (39:53): “Do not despair of the mercy of Allah — indeed, Allah forgives all sins.” (If you forgot or genuinely slept through a prayer, wake up and offer it the moment you remember — never leave it!)",
          ur: "اور کبھی مایوس مت ہونا! اللہ ہمیں سخت تنبیہ اس لیے کرتا ہے کہ وہ ہم سے محبت کرتا ہے اور ہمیں جہنم سے بچانا چاہتا ہے! اگر تم سے پہلے نمازیں چھوٹ گئی ہیں تو معافی کا دروازہ اِسی وقت کھلا ہے۔ سچے دل سے ’’استغفر اللہ‘‘ کہو، پکا ارادہ کرو کہ آئندہ جان بوجھ کر ایک بھی نماز نہیں چھوڑو گے، اور آج ہی سے شروع کر دو۔ قرآن فرماتا ہے (الزمر ٣٩:٥٣): ’’اللہ کی رحمت سے مایوس نہ ہو — بے شک اللہ تمام گناہ معاف فرما دیتا ہے۔‘‘ (اگر واقعی بھول جاؤ یا نیند آ جائے تو یاد آتے ہی فوراً نماز ادا کر لو!)",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Put your hand on your heart and make this promise: “O Allah, please forgive my missed prayers. I fear Your punishment and love Your mercy — help me never to skip a single Salah again!”",
            ur: "دل پر ہاتھ رکھ کر دعا کرو: ’’یا اللہ! میری چھوٹی ہوئی نمازیں معاف فرما۔ میں تیرے عذاب سے ڈرتا ہوں اور تیری رحمت چاہتا ہوں — مجھے کبھی ایک نماز بھی نہ چھوڑنے کی توفیق دے!‘‘",
          },
        ],
      },
    ],
  },

  /* -------------------------------- 5.3 -------------------------------- */
  {
    kind: "content",
    topic: "5.3",
    title: {
      en: "5.3 “No Time at School! No Prayer Room!” — Every Excuse Answered",
      ur: "٥.٣ ”اسکول میں وقت نہیں، کمرہ نہیں!“ — ہر بہانے کا جواب",
    },
    blocks: [
      { t: "h", text: { en: "Exposing Shaytan’s Cleverest Excuses", ur: "شیطان کے ہر بہانے کی حقیقت" } },
      {
        t: "p",
        text: {
          en: "Many children say: “I want to pray, REALLY! It’s just impossible at school!” Let us be completely honest and look at every single excuse — because once you know the simple truth, NO excuse will ever steal your Jannah or pull you away from Allah again!",
          ur: "بہت سے بچے کہتے ہیں: ’’میں واقعی نماز پڑھنا چاہتا ہوں، لیکن اسکول میں یہ بالکل ناممکن ہے!‘‘ آؤ آج بالکل سچائی سے ہر ایک بہانے کا جائزہ لیں — کیونکہ جب تمہیں آسان اور سچا حل مل جائے گا تو کوئی بہانہ تمہیں اللہ کی نماز اور جنت سے نہیں روک سکے گا!",
        },
      },
      {
        t: "table",
        head: [
          { en: "The Excuse Children Make", ur: "بچے جو بہانہ بناتے ہیں" },
          { en: "The Honest Truth & Real Solution", ur: "سچا جواب اور آسان حل" },
        ],
        rows: [
          [
            { en: "“There is NO prayer room at my school!”", ur: "’’میرے اسکول میں نماز کا کمرہ نہیں ہے!‘‘" },
            { en: "The Prophet ﷺ said: “The whole earth has been made clean and a masjid for me!” (Sahih al-Bukhari 335). You do NOT need a fancy carpet or marble room! Carry a tiny pocket mat (or clean jacket/towel), politely ask a teacher for a quiet corner, empty classroom, or library nook during lunch break — even 2 square metres is enough!", ur: "نبی کریم ﷺ نے فرمایا: ’’پوری زمین میرے لیے پاک اور مسجد بنا دی گئی ہے!‘‘ (صحیح البخاری ٣٣٥)۔ تمہیں عالی شان کمرے کی ضرورت نہیں! بستے میں ایک ہلکی سی جائے نماز یا صاف چادر رکھو، اور ٹیچر سے ادب سے خالی کلاس، لائبریری کے کونے یا لان کی صاف جگہ میں 5 منٹ کی اجازت لے لو!" },
          ],
          [
            { en: "“I don’t have TIME at school — classes are back-to-back!”", ur: "’’اسکول میں وقت ہی نہیں ملتا — پیریڈ مسلسل ہوتے ہیں!‘‘" },
            { en: "Wudu takes 2 minutes. A Fard prayer takes 3–4 minutes! Check your lunch break (usually 20–35 minutes) and remember prayer windows are LONG: Zuhr stays open from midday all the way until Asr! Many students either pray in 5 minutes during break OR reach home before Asr begins and pray Zuhr right away.", ur: "وضو میں 2 منٹ اور فرض نماز میں صرف 3 سے 4 منٹ لگتے ہیں! لنچ بریک 20 سے 35 منٹ کا ہوتا ہے، اور نماز کا وقت بھی بہت کھلا ہوتا ہے: ظہر دوپہر سے عصر تک رہتی ہے! تم بریک میں 5 منٹ نکال سکتے ہو یا اگر چھٹی عصر سے پہلے ہو جائے تو گھر آتے ہی فوراً پڑھ سکتے ہو۔" },
          ],
          [
            { en: "“I’m shy! My classmates will laugh or stare at me!”", ur: "’’مجھے شرم آتی ہے! دوست ہنسیں گے یا دیکھیں گے!‘‘" },
            { en: "Be proud to belong to Allah! People don’t feel shy playing sports, eating lunch, or raising hands in front of everyone — why feel shy obeying the King of the universe? When you stand firm politely, Allah puts respect in your friends’ hearts! Even better: find one Muslim friend at school and pray together.", ur: "اللہ کا بندہ ہونے پر فخر کرو! کوئی بچہ سب کے سامنے کھیلنے یا کھانا کھانے میں شرم نہیں محسوس کرتا، پھر کائنات کے مالک کو سجدہ کرنے میں کیسی شرم؟ جب تم ادب اور ہمت سے نماز پڑھو گے تو اللہ خود دوسروں کے دلوں میں تمہاری عزت ڈال دے گا! اور کسی مسلمان دوست کو ساتھ ملا لو تو اور آسان ہو جائے گا۔" },
          ],
          [
            { en: "“What if the school literally forbids leaving class?”", ur: "’’اگر اسکول والے کلاس سے باہر جانے ہی نہ دیں تو؟‘‘" },
            { en: "First, ask your parents to send a polite note or talk to the principal — most schools happily give a 5-minute break for religious prayer when parents ask nicely! Second, remember Fajr, Maghrib, and Isha happen at home anyway (and Asr & Zuhr often fit before/after school). Never use one tough day as an excuse to drop ALL five prayers!", ur: "پہلے والدین سے کہو کہ پرنسپل یا ٹیچر سے ادب سے بات کریں یا چھوٹی سی درخواست لکھ دیں — تقریباً تمام اسکول والدین کے کہنے پر 5 منٹ کی اجازت خوشی سے دے دیتے ہیں! اور یاد رکھو: فجر، مغرب اور عشاء تو ویسے بھی گھر پر ہوتی ہیں۔ ایک مشکل کی وجہ سے پانچوں نمازیں ہرگز مت چھوڑو!" },
          ],
          [
            { en: "“There is no place to do Wudu cleanly at school.”", ur: "’’اسکول میں وضو کرنے کی جگہ نہیں ہے۔‘‘" },
            { en: "Keep your wudu from home! If you make wudu carefully before leaving for school (or wash properly and wear thick clean socks following your teacher’s ruling on wiping over socks / masah if eligible), you may still have wudu by lunchtime! Or carry a small water bottle to make simple minimal wudu cleanly at a sink.", ur: "گھر سے باوضو ہو کر نکلو! اگر تم حفاظت رکھو تو بریک تک وضو باقی رہ سکتا ہے۔ (اور اپنے استاد سے موزوں/جرابوں پر مسح کے صحیح احکام بھی سیکھ سکتے ہو۔) یا بستے میں ایک چھوٹی پانی کی بوتل رکھو اور واش بیسن پر صفائی سے ہلکا سا وضو کر لو۔" },
          ],
          [
            { en: "“I’m too busy with homework, games, or feeling sleepy.”", ur: "’’ہوم ورک، گیم یا نیند کی وجہ سے ٹائم نہیں ملتا۔‘‘" },
            { en: "Read this rule and never forget it: Allah gives you the brain for homework, the strength for games, and the bed for sleep! Pray FIRST, then play and study — your mind will actually feel sharper, fresher, and blessed with barakah!", ur: "یہ سنہری اصول ہمیشہ یاد رکھو: ہوم ورک کا دماغ، کھیل کی طاقت اور آرام کا بستر سب اللہ ہی نے دیا ہے! پہلے نماز، پھر پڑھائی اور کھیل — تم دیکھو گے کہ تمہارا ذہن زیادہ تیز اور وقت میں برکت آ جائے گی!" },
          ],
          [
            { en: "“I don’t know all the Arabic surahs yet!”", ur: "’’مجھے ابھی ساری دعائیں اور سورتیں یاد نہیں ہیں!‘‘" },
            { en: "Never wait to be perfect! You only need a few lines to begin learning today — start praying with what you know, practise beside your parents, and add one new line every week. Allah loves a child who tries sincerely!", ur: "کامل ہونے کا انتظار ہرگز مت کرو! شروع کرنے کے لیے چند جملے کافی ہیں — جتنا آتا ہے اُسی سے آج نماز شروع کرو، والدین کے ساتھ مشق کرو اور ہر ہفتے ایک نئی لائن سیکھو۔ اللہ سچی کوشش کرنے والے بچے سے بے حد محبت کرتا ہے!" },
          ],
        ],
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 335; Sahih Muslim 521", ur: "صحیح البخاری ٣٣٥؛ صحیح مسلم ٥٢١" },
        text: {
          en: "The Prophet ﷺ said: “The earth has been made for me (and for my followers) a place of prayer (masjid) and a means of purification. Therefore, wherever a believer reaches the time of prayer, let him pray there!”",
          ur: "نبی کریم ﷺ نے فرمایا: ’’پوری زمین میرے (اور میری امت کے) لیے سجدہ گاہ (مسجد) اور پاکی کا ذریعہ بنا دی گئی ہے۔ پس جس مسلمان کو جہاں نماز کا وقت ملے وہیں نماز پڑھ لے!‘‘",
        },
      },
      {
        t: "story",
        title: { en: "Amina’s 5-Minute School Victory", ur: "آمنہ کی اسکول میں 5 منٹ کی کامیابی" },
        text: {
          en: "For six months, 10-year-old Amina missed Zuhr at school because she was scared to ask. She kept telling herself, “There’s no prayer room here!” One night her heart felt heavy after reading Surah Al-Muddaththir. The next morning, her father kindly spoke to her teacher. The teacher smiled warmly and said, “Of course! Amina can use the quiet reading corner for five minutes during lunch.” On day one Amina folded a small mat and prayed calmly; on day two two Muslim classmates noticed and asked, “Can we pray with you too?” By the end of the month, six children prayed together every single day — all because one brave child stopped making excuses!",
          ur: "دس سالہ آمنہ چھ مہینے تک ڈر کی وجہ سے اسکول میں ظہر چھوڑتی رہی۔ وہ خود سے کہتی رہتی: ’’یہاں کوئی نماز کا کمرہ نہیں ہے!‘‘ ایک رات سورۃ المدثر پڑھ کر اُس کا دل کانپ اٹھا۔ اگلی صبح اُس کے ابو نے ادب سے ٹیچر سے بات کی۔ ٹیچر نے مسکرا کر کہا: ’’بالکل! آمنہ لنچ بریک میں پانچ منٹ لائبریری کے پُرسکون کونے میں نماز پڑھ سکتی ہے۔‘‘ پہلے دن آمنہ نے اپنی چھوٹی جائے نماز بچھا کر نماز پڑھی؛ دوسرے دن دو اور ہم جماعتوں نے پوچھا: ’’کیا ہم بھی ساتھ پڑھیں؟‘‘ مہینے کے آخر تک چھ بچے روزانہ ایک ساتھ نماز پڑھ رہے تھے — صرف اس لیے کہ ایک بہادر بچے نے بہانے بنانا چھوڑ دیا!",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Build your School Namaz Kit today: (1) One tiny folded pocket prayer mat or clean scarf, (2) A small water bottle for wudu if needed, and (3) One honest chat with your parents to plan where you will pray Zuhr/Asr!",
            ur: "آج اپنا اسکول نماز کِٹ بناؤ: (١) ایک چھوٹی ہلکی جائے نماز یا صاف چادر، (٢) ضرورت کے لیے پانی کی چھوٹی بوتل، اور (٣) والدین کے ساتھ مل کر ظہر/عصر کا وقت اور جگہ طے کرو!",
          },
          {
            en: "Write one excuse you used before — and cross it out with a bold line! Starting right now, you are a Namazi!",
            ur: "اپنا کوئی پرانا بہانہ کاغذ پر لکھ کر کاٹ دو! آج سے اور ابھی سے تم ایک پکے نمازی ہو!",
          },
        ],
      },
    ],
  },

  ...namazStoryPages,

  /* -------------------------------- 5.10 -------------------------------- */
  {
    kind: "content",
    topic: "5.10",
    title: {
      en: "5.10 What is Namaz & Why Do We Pray?",
      ur: "٥.١٠ نماز کیا ہے اور ہم کیوں پڑھتے ہیں؟",
    },
    blocks: [
      { t: "h", text: { en: "A Daily Meeting with Our Creator", ur: "اپنے خالق سے روزانہ کی ملاقات" } },
      {
        t: "img",
        src: dawnMadinah,
        side: "right",
        alt: {
          en: "Peaceful dawn light over a historic mosque courtyard",
          ur: "تاریخی مسجد کے صحن پر صبح کا پُرسکون نور",
        },
      },
      {
        t: "p",
        text: {
          en: "Namaz (called Salah in Arabic) is the second pillar of Islam and the greatest act of daily worship. It is a special conversation between a believer and Allah. Five times every day we step away from play, school and work to stand before our Creator, thank Him for His endless blessings, ask for His guidance and find true peace in our hearts.",
          ur: "نماز (عربی میں صلوٰۃ) اسلام کا دوسرا عظیم رکن اور روزانہ کی سب سے بڑی عبادت ہے۔ یہ بندے اور اللہ کے درمیان ایک خاص ملاقات اور گفتگو ہے۔ دن میں پانچ مرتبہ ہم کھیل، تعلیم اور کام سے وقت نکال کر اپنے خالق کے سامنے کھڑے ہوتے ہیں، اُس کی بے شمار نعمتوں کا شکر ادا کرتے ہیں، ہدایت مانگتے ہیں اور اپنے دل میں سچا سکون پاتے ہیں۔",
        },
      },
      {
        t: "p",
        text: {
          en: "Allah did not make Salah compulsory to make our life hard. He gave it to us as a gift of mercy! Just as a body needs food and water several times a day to stay strong, our soul needs Salah five times a day to stay clean, calm and close to Allah. Prayer keeps us away from bad habits, lying, anger and unkind words.",
          ur: "اللہ نے نماز ہمارے لیے مشکل پیدا کرنے کے لیے نہیں بلکہ رحمت اور تحفے کے طور پر فرض کی ہے۔ جس طرح جسم کو مضبوط رہنے کے لیے دن میں کئی بار کھانے اور پانی کی ضرورت ہوتی ہے، اسی طرح روح کو پاک، پُرسکون اور اللہ کے قریب رہنے کے لیے دن میں پانچ بار نماز کی ضرورت ہوتی ہے۔ نماز ہمیں بری عادتوں، جھوٹ، غصے اور ناگوار باتوں سے بچاتی ہے۔",
        },
      },
      {
        t: "list",
        items: [
          {
            en: "Remembrance of Allah: Salah reminds us who created us and who watches over us every moment.",
            ur: "اللہ کی یاد: نماز ہمیں یاد دلاتی ہے کہ ہمارا خالق کون ہے اور کون ہر لمحہ ہمیں دیکھ رہا ہے۔",
          },
          {
            en: "Gratitude & Dua: In prayer we praise Allah and ask Him for health, knowledge, forgiveness and Jannah.",
            ur: "شکر اور دعا: نماز میں ہم اللہ کی تعریف کرتے ہیں اور صحت، علم، مغفرت اور جنت مانگتے ہیں۔",
          },
          {
            en: "Discipline & Time Management: Five daily prayers teach us to respect time and stay organised.",
            ur: "نظم و ضبط اور وقت کی پابندی: پانچ وقت کی نمازیں ہمیں وقت کی قدر اور نظم سکھاتی ہیں۔",
          },
          {
            en: "Cleanliness & Good Character: Preparing with wudu keeps our body fresh and our manners gentle.",
            ur: "پاکیزگی اور اچھا کردار: وضو اور نماز جسم کو تروتازہ اور اخلاق کو خوبصورت بناتی ہیں۔",
          },
        ],
      },
      {
        t: "ayah",
        ar: "وَأَقِمِ الصَّلَاةَ لِذِكْرِي",
        ref: { en: "Surah Ta-Ha 20:14", ur: "سورۃ طٰہٰ ٢٠:١٤" },
        text: {
          en: "“And establish prayer for My remembrance.”",
          ur: "’’اور میرے ذکر (یاد) کے لیے نماز قائم کرو۔‘‘",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sunan at-Tirmidhi 413; Sunan Abi Dawud 495", ur: "سنن الترمذی ٤١٣؛ سنن ابی داؤد ٤٩٥" },
        text: {
          en: "The Prophet ﷺ taught that the very first deed a person will be asked about on the Day of Judgement is Salah. And he lovingly instructed parents: “Teach your children to pray when they are seven years old.”",
          ur: "نبی کریم ﷺ نے فرمایا کہ قیامت کے دن بندے سے سب سے پہلے نماز کا حساب لیا جائے گا۔ اور والدین کو شفقت سے فرمایا: ’’اپنے بچوں کو سات سال کی عمر میں نماز سکھاؤ۔‘‘",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Before your next prayer, pause for a moment and think: “I am going to talk to Allah, who loves me.”",
            ur: "اگلی نماز سے پہلے لمحہ بھر رُک کر سوچو: ’’میں اللہ سے بات کرنے جا رہا ہوں جو مجھ سے محبت کرتا ہے۔‘‘",
          },
          {
            en: "Learn one small reason why prayer brings peace and share it with your family today.",
            ur: "نماز سے سکون ملنے کی ایک وجہ یاد کر کے آج گھر والوں کو سناؤ۔",
          },
        ],
      },
    ],
  },

  /* -------------------------------- 5.11 -------------------------------- */
  {
    kind: "content",
    topic: "5.11",
    title: {
      en: "5.11 The Five Daily Prayers & Their Times",
      ur: "٥.١١ پانچ وقت کی نمازیں اور اُن کے اوقات",
    },
    blocks: [
      { t: "h", text: { en: "Five Peaceful Pauses Through the Day", ur: "پورے دن میں پانچ پُرسکون وقفے" } },
      {
        t: "p",
        text: {
          en: "Muslims offer five obligatory (fard) prayers every day and night. Each prayer has its own fixed time window tied to the movement of the sun. Knowing the prayer times helps us plan our study, meals, games and sleep so that we never miss our special appointment with Allah.",
          ur: "مسلمان دن اور رات میں پانچ فرض نمازیں ادا کرتے ہیں۔ ہر نماز کا اپنا مقرر وقت ہے جو سورج کی حرکت کے مطابق بدلتا ہے۔ نماز کے اوقات جاننے سے ہم اپنی پڑھائی، کھانے، کھیل اور نیند کو اس طرح ترتیب دیتے ہیں کہ اللہ سے ہماری خاص ملاقات کبھی قضا نہ ہو۔",
        },
      },
      {
        t: "table",
        head: [
          { en: "Prayer", ur: "نماز" },
          { en: "When It Begins", ur: "آغاز کا وقت" },
          { en: "When It Ends", ur: "اختتام کا وقت" },
          { en: "Key Lesson", ur: "اہم سبق" },
        ],
        rows: [
          [
            { en: "1. Fajr (Dawn)", ur: "١۔ فجر (صبح)" },
            { en: "At true dawn (Subh Sadiq), when a faint white light spreads across the horizon.", ur: "صبحِ صادق کے وقت، جب افق پر سفید روشنی پھیلنے لگے۔" },
            { en: "Just before sunrise.", ur: "سورج طلوع ہونے سے پہلے تک۔" },
            { en: "Start the day with Allah’s remembrance and barakah.", ur: "دن کا آغاز اللہ کی یاد اور برکت سے کریں۔" },
          ],
          [
            { en: "2. Zuhr (Midday)", ur: "٢۔ ظہر (دوپہر)" },
            { en: "Just after midday, when the sun moves past its highest point (zawal).", ur: "دوپہر کے بعد، جب سورج ٹھیک وسط سے ڈھل جائے۔" },
            { en: "When Asr time begins.", ur: "عصر کا وقت شروع ہونے تک۔" },
            { en: "Pause your busy day to refresh your heart.", ur: "مصروف دن میں ٹھہر کر دل کو تروتازہ کریں۔" },
          ],
          [
            { en: "3. Asr (Afternoon)", ur: "٣۔ عصر (سہ پہر)" },
            { en: "In the afternoon when shadows grow longer (exact start depends on the recognised school).", ur: "سہ پہر کو جب سائے لمبے ہو جائیں (معتبر فقہی طریقے کے مطابق)۔" },
            { en: "Before sunset (do not delay until the sun turns pale).", ur: "غروبِ آفتاب سے پہلے (بغیر وجہ دیر نہ کریں)۔" },
            { en: "Stay strong and alert before the day ends.", ur: "دن ختم ہونے سے پہلے چست اور متوجہ رہیں۔" },
          ],
          [
            { en: "4. Maghrib (Sunset)", ur: "٤۔ مغرب (شام)" },
            { en: "Immediately after the sun completely sets below the horizon.", ur: "سورج مکمل غروب ہونے کے فوراً بعد۔" },
            { en: "Until the evening twilight disappears.", ur: "شام کی سرخی ختم ہونے تک۔" },
            { en: "Thank Allah for protecting you all day long.", ur: "دن بھر حفاظت کرنے پر اللہ کا شکر ادا کریں۔" },
          ],
          [
            { en: "5. Isha (Night)", ur: "٥۔ عشاء (رات)" },
            { en: "After the evening twilight fades and the night sky settles.", ur: "شام کی سرخی ختم ہو کر رات چھا جانے کے بعد۔" },
            { en: "Preferably before midnight; continues until Fajr.", ur: "آدھی رات سے پہلے پڑھنا بہتر ہے؛ فجر سے پہلے تک رہتا ہے۔" },
            { en: "End your day in peace, asking Allah for mercy.", ur: "سکون اور دعا کے ساتھ دن کا اختتام کریں۔" },
          ],
        ],
      },
      {
        t: "p",
        text: {
          en: "Important note: Exact clock times change every day as the seasons change and differ from city to city. Always check your local masjid’s timetable or a trusted prayer-time calendar approved by your family. Also remember there are three brief moments when optional prayers should not be offered: while the sun is rising, at exact solar noon (zawal), and while the sun is setting.",
          ur: "ضروری بات: موسم اور شہر کے مطابق نماز کے صحیح اوقات روزانہ بدلتے ہیں۔ ہمیشہ اپنی مقامی مسجد کے اوقات نامے یا والدین کے معتبر کیلنڈر سے وقت دیکھیں۔ یہ بھی یاد رکھیں کہ تین مختصر اوقات میں نفل نماز نہیں پڑھی جاتی: عین طلوعِ آفتاب کے وقت، ٹھیک زوال (نصف النہار) کے وقت، اور عین غروبِ آفتاب کے وقت۔",
        },
      },
      {
        t: "ayah",
        ar: "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا",
        ref: { en: "Surah An-Nisa 4:103", ur: "سورۃ النساء ٤:١٠٣" },
        text: {
          en: "“Indeed, prayer has been decreed upon the believers a decree of specified times.”",
          ur: "’’بے شک نماز مومنوں پر اپنے مقررہ وقت پر فرض کی گئی ہے۔‘‘",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Copy today’s five prayer times from your local masjid timetable into your notebook.",
            ur: "آج کے پانچوں نماز کے اوقات مقامی مسجد کے جدول سے اپنی کاپی میں لکھو۔",
          },
          {
            en: "Ask your parents which prayer is easiest for you to pray on time right now and focus on it all week.",
            ur: "والدین سے پوچھو کہ تمہارے لیے کون سی نماز وقت پر پڑھنا سب سے آسان ہے، اور پورا ہفتہ اُس کا خیال رکھو۔",
          },
        ],
      },
    ],
  },

  /* -------------------------------- 5.12 -------------------------------- */
  {
    kind: "content",
    topic: "5.12",
    title: {
      en: "5.12 Conditions Before Namaz (Shurut)",
      ur: "٥.١٢ نماز کی شرائط (نماز سے پہلے کی تیاریاں)",
    },
    blocks: [
      { t: "h", text: { en: "Seven Preparations Before Standing in Prayer", ur: "نماز شروع کرنے سے پہلے کی سات تیاریاں" } },
      {
        t: "p",
        text: {
          en: "Just as you get dressed neatly and pack your bag before going to school, you must prepare properly before standing before Allah. Scholars call these preparations the Shurut (conditions) of Salah. When these conditions are fulfilled, your prayer is valid and ready to begin.",
          ur: "جس طرح اسکول جانے سے پہلے صاف لباس پہنتے اور تیاری کرتے ہیں، اسی طرح اللہ کے سامنے کھڑا ہونے سے پہلے بھی مکمل تیاری ضروری ہے۔ علماء اِنہیں شرائطِ نماز کہتے ہیں۔ جب یہ شرائط پوری ہوں تب نماز درست ہوتی ہے۔",
        },
      },
      {
        t: "table",
        head: [
          { en: "Condition", ur: "شرط" },
          { en: "Full Explanation", ur: "مکمل وضاحت" },
        ],
        rows: [
          [
            { en: "1. Clean Body (Taharah)", ur: "١۔ بدن کی پاکیزگی" },
            { en: "Your body must be free from impurity, and you must have fresh wudu (and ghusl if ever required).", ur: "جسم ہر قسم کی نجاست سے پاک ہو اور آپ باوضو ہوں (اور ضرورت ہو تو غسل کیا ہو)۔" },
          ],
          [
            { en: "2. Clean Clothes", ur: "٢۔ کپڑوں کی پاکیزگی" },
            { en: "The clothes you wear during Namaz must be clean and free from impure stains.", ur: "نماز کے کپڑے پاک صاف ہوں اور اُن پر کوئی نجاست نہ لگی ہو۔" },
          ],
          [
            { en: "3. Clean Place", ur: "٣۔ جگہ کی پاکیزگی" },
            { en: "The floor, mat or ground where your feet, knees, hands and forehead touch must be clean.", ur: "وہ جگہ یا جائے نماز پاک ہو جہاں پاؤں، گھٹنے، ہاتھ اور پیشانی لگے گی۔" },
          ],
          [
            { en: "4. Covering the Body (Satr)", ur: "٤۔ ستر ڈھانپنا" },
            { en: "Dress modestly and cover the required parts of the body according to Islamic teaching for boys and girls.", ur: "باوقار اور شائستہ لباس پہننا اور لڑکوں اور لڑکیوں کے لیے مقررہ ستر ڈھانپنا۔" },
          ],
          [
            { en: "5. Proper Prayer Time", ur: "٥۔ نماز کا وقت ہونا" },
            { en: "Make sure the prayer time has already started; praying before its time begins does not count.", ur: "یقین کر لیں کہ نماز کا وقت داخل ہو چکا ہے؛ وقت سے پہلے پڑھی گئی نماز نہیں ہوتی۔" },
          ],
          [
            { en: "6. Facing the Qiblah", ur: "٦۔ قبلہ رُخ ہونا" },
            { en: "Turn your chest and face towards the direction of the Ka‘bah in Makkah. If unsure, ask an adult or check a trusted compass.", ur: "اپنا رخ اور سینہ مکہ مکرمہ میں کعبۃ اللہ کی سمت رکھیں۔ سمت معلوم نہ ہو تو کسی بڑے سے پوچھیں۔" },
          ],
          [
            { en: "7. Sincere Intention (Niyyah)", ur: "٧۔ سچی نیت" },
            { en: "Know firmly in your heart which prayer you are offering and that you are praying only for Allah’s sake.", ur: "دل میں پکا ارادہ ہو کہ کون سی نماز پڑھ رہے ہیں اور صرف اللہ کی رضا کے لیے پڑھ رہے ہیں۔" },
          ],
        ],
      },
      {
        t: "p",
        text: {
          en: "Niyyah (intention) lives inside the heart—you do not have to shout it out loud. Still, some teachers help young learners remember it gently by naming the prayer (for example, “two rak‘ahs fard of Fajr”) so they do not mix up the prayers while learning.",
          ur: "نیت دراصل دل کے پکے ارادے کا نام ہے، اسے زور سے بولنا ضروری نہیں۔ البتہ بعض اساتذہ بچوں کی آسانی کے لیے ذہن میں نماز کا نام یاد کرواتے ہیں (مثلاً فجر کی دو رکعت فرض) تاکہ سیکھتے ہوئے غلطی نہ ہو۔",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 1; Sahih Muslim 1907", ur: "صحیح البخاری ١؛ صحیح مسلم ١٩٠٧" },
        text: {
          en: "The Prophet ﷺ said: “Actions are judged only by intentions, and every person will have what they intended.”",
          ur: "نبی کریم ﷺ نے فرمایا: ’’اعمال کا دارومدار نیتوں پر ہے، اور ہر شخص کو وہی ملے گا جس کی اُس نے نیت کی۔‘‘",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Before praying at home today, check all 7 conditions one by one like a young hero!",
            ur: "آج گھر میں نماز سے پہلے ساتوں شرائط باری باری چیک کرو۔",
          },
          {
            en: "Ask an adult to show you the Qiblah direction in every room where you pray.",
            ur: "کسی بڑے سے پوچھو کہ گھر میں نماز پڑھنے کی جگہ پر قبلہ کس سمت ہے؟",
          },
        ],
      },
    ],
  },

  /* -------------------------------- 5.13 -------------------------------- */
  {
    kind: "content",
    topic: "5.13",
    title: {
      en: "5.13 Wudu — Complete Step-by-Step Guide",
      ur: "٥.١٣ وضو کا مکمل اور درست طریقہ",
    },
    blocks: [
      { t: "h", text: { en: "The Key to Prayer", ur: "نماز کی چابی" } },
      {
        t: "img",
        src: wudu,
        side: "left",
        alt: {
          en: "Illustrated steps of performing wudu cleanly and calmly",
          ur: "سکون اور صفائی سے وضو کرنے کے مراحل کی تصویر",
        },
      },
      {
        t: "p",
        text: {
          en: "Wudu (ablution) is the special washing we do before Salah and before touching the Quran. The Prophet ﷺ told us that purification is half of faith. When we wash our hands, mouth, face, arms and feet with fresh water, we wash away dust, tiredness and even small sins!",
          ur: "وضو وہ خاص پاکیزگی ہے جو ہم نماز پڑھنے اور قرآن مجید کو چھونے سے پہلے کرتے ہیں۔ نبی کریم ﷺ نے فرمایا کہ پاکیزگی آدھا ایمان ہے۔ جب ہم تازہ پانی سے ہاتھ، منہ، چہرہ، بازو اور پاؤں دھوتے ہیں تو گرد، تھکن اور چھوٹے گناہ بھی جھڑ جاتے ہیں۔",
        },
      },
      { t: "h", text: { en: "Step-by-Step Order of Wudu", ur: "وضو کے مکمل مراحل ترتیب سے" } },
      {
        t: "list",
        items: [
          { en: "1. Intention & Bismillah: Make the intention in your heart for wudu and say “Bismillah.”", ur: "١۔ نیت اور بسم اللہ: دل میں وضو کی نیت کرو اور ’’بسم اللہ‘‘ کہو۔" },
          { en: "2. Wash both hands up to the wrists three times, rubbing between the fingers.", ur: "٢۔ دونوں ہاتھ گٹوں تک تین بار دھوؤ اور انگلیوں کا خلال کرو۔" },
          { en: "3. Rinse the mouth three times thoroughly (use miswak or gently clean teeth if available).", ur: "٣۔ تین بار اچھی طرح کلی کرو (مسواک دستیاب ہو تو مسواک کر لو)۔" },
          { en: "4. Sniff water gently into the nose with the right hand and blow it out with the left, three times.", ur: "٤۔ دائیں ہاتھ سے ناک میں نرم انداز میں پانی ڈالو اور بائیں سے صاف کرو، تین بار۔" },
          { en: "5. Wash the entire face three times — from the hairline to under the chin, and from ear to ear.", ur: "٥۔ پورا چہرہ تین بار دھوؤ — ماتھے کے بالوں سے ٹھوڑی کے نیچے تک اور ایک کان سے دوسرے کان تک۔" },
          { en: "6. Wash the right arm including the elbow three times, then the left arm including the elbow three times.", ur: "٦۔ پہلے دایاں بازو کہنی سمیت تین بار، پھر بایاں بازو کہنی سمیت تین بار دھوؤ۔" },
          { en: "7. Wipe the head (masah) once with wet hands from front to back and back again, then wipe inside and behind both ears.", ur: "٧۔ گیلے ہاتھوں سے ایک بار سر کا مسح کرو، پھر کانوں کے اندر اور پیچھے مسح کرو۔" },
          { en: "8. Wash the right foot including the ankle three times, then the left foot including the ankle three times, rubbing between the toes.", ur: "٨۔ پہلے دایاں پاؤں ٹخنوں سمیت تین بار اور پھر بایاں پاؤں تین بار دھوؤ اور انگلیوں کے درمیان خلال کرو۔" },
        ],
      },
      {
        t: "p",
        text: {
          en: "Four Fard (Essential) Acts of Wudu: If any of these four is missed or left dry, wudu is not complete — (1) washing the entire face once, (2) washing both arms including the elbows once, (3) wiping the head once, and (4) washing both feet including the ankles once. Note: Keep the tap low! The Prophet ﷺ warned us never to waste water even beside a flowing river.",
          ur: "وضو کے چار فرض: اگر ان میں سے کوئی ایک رہ جائے یا ذرا سی جگہ خشک رہ جائے تو وضو مکمل نہیں ہوتا: (١) پورا چہرہ ایک بار دھونا، (٢) دونوں بازو کہنیوں سمیت ایک بار دھونا، (٣) سر کا مسح کرنا، (٤) دونوں پاؤں ٹخنوں سمیت ایک بار دھونا۔ اہم نصیحت: نل ہلکا کھولو! نبی ﷺ نے بہتے دریا کے کنارے بھی پانی ضائع کرنے سے منع فرمایا ہے۔",
        },
      },
      {
        t: "p",
        text: {
          en: "What Breaks Wudu? Going to the toilet, passing wind, deep sleep while lying down, heavy bleeding or flowing pus, and vomiting a mouthful (exact details taught by your family’s scholar). If water is unavailable or harmful for an ill person, Islam allows Tayammum — ask an adult or teacher to explain it.",
          ur: "وضو کن چیزوں سے ٹوٹتا ہے؟ حاجت کے لیے جانا، ہوا خارج ہونا، لیٹ کر گہری نیند سو جانا، جسم سے بہتا ہوا خون یا پیپ نکلنا، اور منہ بھر قے ہونا (تفصیل اپنے عالم یا استاد سے سیکھیں)۔ اگر پانی نہ ہو یا بیمار کو نقصان کا اندیشہ ہو تو دین میں تیمم کی رخصت ہے؛ اس کا طریقہ کسی بڑے سے پوچھیں۔",
        },
      },
      {
        t: "ayah",
        ar: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
        ref: { en: "Dua After Wudu (Sahih Muslim 234)", ur: "وضو کے بعد کی دعا (صحیح مسلم ٢٣٤)" },
        text: {
          en: "“I bear witness that there is no god worthy of worship except Allah, and I bear witness that Muhammad is His servant and Messenger.”",
          ur: "’’میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی عبادت کے لائق نہیں اور میں گواہی دیتا ہوں کہ محمد ﷺ اللہ کے بندے اور رسول ہیں۔‘‘",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Keep the water tap half-closed during wudu today so not a single drop is wasted.",
            ur: "آج وضو کرتے وقت نل آدھا بند رکھو تاکہ ایک قطرہ بھی ضائع نہ ہو۔",
          },
          {
            en: "Memorise the short Shahadah dua recited after finishing wudu.",
            ur: "وضو مکمل ہونے کے بعد پڑھی جانے والی دعا یاد کرو۔",
          },
        ],
      },
    ],
  },

  /* -------------------------------- 5.14 -------------------------------- */
  {
    kind: "content",
    topic: "5.14",
    title: {
      en: "5.14 Adhan & Iqamah — The Call to Prayer",
      ur: "٥.١٤ اذان اور اقامت — نماز کی پکار",
    },
    blocks: [
      { t: "h", text: { en: "A Beautiful Call Heard Around the World", ur: "دنیا بھر میں گونجنے والی خوبصورت پکار" } },
      {
        t: "p",
        text: {
          en: "Five times a day, from Makkah to Madinah to towns across the globe, the Adhan echoes out to remind people that prayer time has started. The person who calls the Adhan is called the Mu’adhdhin, just like the brave companion Bilal (R.A) who was the very first Mu’adhdhin in Islam! Just before the congregational prayer actually stands up, a shorter, quicker call called the Iqamah is given.",
          ur: "دن میں پانچ بار مکہ اور مدینہ سے لے کر پوری دنیا کے شہروں اور دیہاتوں تک اذان کی صدا گونجتی ہے جو یاد دلاتی ہے کہ نماز کا وقت ہو گیا ہے۔ اذان دینے والے کو مؤذن کہتے ہیں، جیسے جلیل القدر صحابی حضرت بلالؓ اسلام کے پہلے مؤذن تھے! باجماعت نماز شروع ہونے سے ٹھیک پہلے جو مختصر پکار دی جاتی ہے اُسے اقامت کہتے ہیں۔",
        },
      },
      {
        t: "table",
        head: [
          { en: "Arabic Phrase", ur: "عربی الفاظ" },
          { en: "Meaning", ur: "مطلب" },
          { en: "How to Reply", ur: "جواب کیا دیں" },
        ],
        rows: [
          [
            { en: "Allahu Akbar", ur: "اللَّهُ أَكْبَرُ" },
            { en: "Allah is the Greatest", ur: "اللہ سب سے بڑا ہے" },
            { en: "Repeat: Allahu Akbar", ur: "وہی دہرائیں: اللہ اکبر" },
          ],
          [
            { en: "Ash-hadu an la ilaha illallah", ur: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ" },
            { en: "I testify none deserves worship except Allah", ur: "میں گواہی دیتا ہوں اللہ کے سوا کوئی معبود نہیں" },
            { en: "Repeat the same words", ur: "وہی الفاظ دہرائیں" },
          ],
          [
            { en: "Ash-hadu anna Muhammadar Rasulullah", ur: "أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ" },
            { en: "I testify Muhammad ﷺ is Allah’s Messenger", ur: "میں گواہی دیتا ہوں محمد ﷺ اللہ کے رسول ہیں" },
            { en: "Repeat the same words", ur: "وہی الفاظ دہرائیں" },
          ],
          [
            { en: "Hayya ‘alas-Salah / Hayya ‘alal-Falah", ur: "حَيَّ عَلَى الصَّلَاةِ / حَيَّ عَلَى الْفَلَاحِ" },
            { en: "Come to prayer / Come to success", ur: "آؤ نماز کی طرف / آؤ کامیابی کی طرف" },
            { en: "Say: La hawla wa la quwwata illa billah", ur: "کہیں: لا حول ولا قوۃ الا باللہ" },
          ],
          [
            { en: "As-salatu khayrun minan-nawm (Fajr only)", ur: "الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ (صرف فجر)" },
            { en: "Prayer is better than sleep", ur: "نماز نیند سے بہتر ہے" },
            { en: "Say: Sadaqta wa bararta", ur: "کہیں: صدقت و بررت" },
          ],
          [
            { en: "Qad qamatis-salah (Iqamah only)", ur: "قَدْ قَامَتِ الصَّلَاةُ (صرف اقامت)" },
            { en: "The prayer has now begun", ur: "بے شک نماز کھڑی ہو گئی" },
            { en: "Stand calmly in straight rows", ur: "سکون سے سیدھی صفوں میں کھڑے ہو جائیں" },
          ],
        ],
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 614; Sahih Muslim 383", ur: "صحیح البخاری ٦١٤؛ صحیح مسلم ٣٨٣" },
        text: {
          en: "“When you hear the call to prayer (Adhan), say what the Mu’adhdhin says.” After the Adhan finishes, send Durood on the Prophet ﷺ and recite the Dua after Adhan asking Allah for the Prophet’s ﷺ high station (Al-Wasilah).",
          ur: "’’جب تم اذان سنو تو وہی کہو جو مؤذن کہتا ہے۔‘‘ اذان مکمل ہونے پر نبی کریم ﷺ پر درود بھیجو اور اذان کے بعد کی دعا پڑھو جس میں آپ ﷺ کے لیے مقامِ وسیلہ کی دعا کی جاتی ہے۔",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "When you hear the next Adhan, pause talking or playing and reply softly to each line.",
            ur: "اگلی اذان سنتے ہی بات یا کھیل روک کر آہستہ آواز میں ہر جملے کا جواب دو۔",
          },
          {
            en: "Practise recognising the difference between Adhan and Iqamah with an adult.",
            ur: "کسی بڑے سے اذان اور اقامت کے فرق کی مشق کرو۔",
          },
        ],
      },
    ],
  },

  /* -------------------------------- 5.15 -------------------------------- */
  {
    kind: "content",
    topic: "5.15",
    title: {
      en: "5.15 Rak‘ahs of All Five Daily Prayers",
      ur: "٥.١٥ پانچوں نمازوں کی رکعتیں",
    },
    blocks: [
      { t: "h", text: { en: "Understanding Fard, Sunnah, Witr & Nafl", ur: "فرض، سنت، وتر اور نفل کا فرق" } },
      {
        t: "p",
        text: {
          en: "One rak‘ah is one complete unit of prayer consisting of standing, bowing (ruku) and two prostrations (sujud). Each daily prayer has obligatory Fard rak‘ahs that every eligible Muslim must pray. Alongside Fard, the Prophet ﷺ regularly prayed extra Sunnah prayers because he loved being close to Allah. Every night at Isha, we also pray Witr.",
          ur: "ایک رکعت نماز کا ایک مکمل دور ہے جس میں قیام، رکوع اور دو سجدے ہوتے ہیں۔ ہر روزانہ نماز میں فرض رکعتیں ہوتی ہیں جو ہر اہل مسلمان پر لازم ہیں۔ فرائض کے ساتھ نبی کریم ﷺ محبت اور قربِ الٰہی کے لیے سنت رکعتیں بھی باقاعدگی سے ادا فرماتے تھے۔ عشاء کے ساتھ وتر کی نماز بھی پڑھی جاتی ہے۔",
        },
      },
      {
        t: "table",
        head: [
          { en: "Prayer", ur: "نماز" },
          { en: "Sunnah Before", ur: "پہلے سنت" },
          { en: "Fard", ur: "فرض" },
          { en: "After (Sunnah / Witr)", ur: "بعد (سنت / وتر)" },
          { en: "Common Total", ur: "عام مجموعہ" },
        ],
        rows: [
          [
            { en: "Fajr", ur: "فجر" },
            { en: "2 Sunnah", ur: "٢ سنت" },
            { en: "2 Fard", ur: "٢ فرض" },
            { en: "—", ur: "—" },
            { en: "4 Rak‘ahs", ur: "٤ رکعتیں" },
          ],
          [
            { en: "Zuhr", ur: "ظہر" },
            { en: "4 Sunnah", ur: "٤ سنت" },
            { en: "4 Fard", ur: "٤ فرض" },
            { en: "2 Sunnah (+ 2 Nafl)", ur: "٢ سنت (+ ٢ نفل)" },
            { en: "10–12 Rak‘ahs", ur: "١٠ تا ١٢ رکعتیں" },
          ],
          [
            { en: "Asr", ur: "عصر" },
            { en: "4 Sunnah (optional)", ur: "٤ سنت غیر مؤکدہ" },
            { en: "4 Fard", ur: "٤ فرض" },
            { en: "—", ur: "—" },
            { en: "4–8 Rak‘ahs", ur: "٤ تا ٨ رکعتیں" },
          ],
          [
            { en: "Maghrib", ur: "مغرب" },
            { en: "—", ur: "—" },
            { en: "3 Fard", ur: "٣ فرض" },
            { en: "2 Sunnah (+ 2 Nafl)", ur: "٢ سنت (+ ٢ نفل)" },
            { en: "5–7 Rak‘ahs", ur: "٥ تا ٧ رکعتیں" },
          ],
          [
            { en: "Isha", ur: "عشاء" },
            { en: "4 Sunnah (optional)", ur: "٤ سنت غیر مؤکدہ" },
            { en: "4 Fard", ur: "٤ فرض" },
            { en: "2 Sunnah, 3 Witr (+ 2 Nafl)", ur: "٢ سنت، ٣ وتر (+ ٢ نفل)" },
            { en: "9–17 Rak‘ahs", ur: "٩ تا ١٧ رکعتیں" },
          ],
        ],
      },
      {
        t: "list",
        items: [
          {
            en: "Fard (2, 4, 4, 3, 4 = 17 total): Obligatory prayers commanded directly by Allah. Never miss them!",
            ur: "فرض (٢، ٤، ٤، ٣، ٤ = کل ١٧): اللہ کے براہِ راست حکم سے لازم نمازیں۔ اِنہیں کبھی نہ چھوڑیں!",
          },
          {
            en: "Sunnah: Prayers the Prophet ﷺ loved and prayed regularly alongside Fard. They bring huge reward and complete any small gaps.",
            ur: "سنت: وہ نمازیں جو نبی ﷺ نے باقاعدگی سے ادا کیں۔ یہ بہت زیادہ اجر دلاتی ہیں اور فرض کی کوتاہی کو پورا کرتی ہیں۔",
          },
          {
            en: "Witr & Nafl: Witr is prayed at night after Isha (commonly 3 rak‘ahs in South Asia; recognised schools differ slightly on Witr and optional Sunnah counts—always follow your family’s teacher).",
            ur: "وتر اور نفل: وتر عشاء کے بعد رات کو پڑھی جاتی ہے (برصغیر میں عام طور پر ٣ رکعتیں؛ مختلف معتبر مکاتب میں وتر اور نفل کی تعداد میں معمولی فرق ہوتا ہے—اپنے گھر کے استاد کے طریقے پر عمل کریں)۔",
          },
        ],
      },
      {
        t: "apply",
        items: [
          {
            en: "Practise saying the Fard rak‘ah count quickly like a rhyme: Fajr 2, Zuhr 4, Asr 4, Maghrib 3, Isha 4 (total 17)!",
            ur: "فرض رکعتوں کو گنگنا کر یاد کرو: فجر ٢، ظہر ٤، عصر ٤، مغرب ٣، عشاء ٤ (کل ١٧)!",
          },
        ],
      },
    ],
  },

  /* -------------------------------- 5.16 -------------------------------- */
  {
    kind: "content",
    topic: "5.16",
    title: {
      en: "5.16 How to Perform One Complete Rak‘ah",
      ur: "٥.١٦ ایک مکمل رکعت ادا کرنے کا طریقہ",
    },
    blocks: [
      { t: "h", text: { en: "Step-by-Step Movements of Salah", ur: "نماز کی تمام حرکات ترتیب کے ساتھ" } },
      {
        t: "img",
        src: lanternBook,
        side: "right",
        alt: {
          en: "Warm lantern light beside an open prayer book",
          ur: "کھلی کتاب کے پاس روشن چراغ کی پُرسکون روشنی",
        },
      },
      {
        t: "p",
        text: {
          en: "Stand calmly facing the Qiblah with clean clothes and fresh wudu. Keep your eyes gently resting on the spot where your forehead will touch in sujud. Here is the complete journey of one rak‘ah and how to end your prayer beautifully.",
          ur: "پاک کپڑوں اور تازہ وضو کے ساتھ قبلہ رُخ ہو کر پُرسکون کھڑے ہو جائیں۔ اپنی نظریں نرمی سے سجدے کی جگہ پر ٹکائیں۔ آئیے ایک مکمل رکعت اور نماز کے اختتام کا پورا طریقہ ترتیب سے سیکھیں۔",
        },
      },
      {
        t: "list",
        items: [
          {
            en: "1. Takbir-e-Tahrima (Opening Takbir): Raise both hands to your ears (or shoulders as taught by your teacher), say “Allahu Akbar,” and fold your hands neatly (right over left).",
            ur: "١۔ تکبیرِ تحریمہ: دونوں ہاتھ کانوں (یا کندھوں، جیسا استاد نے سکھایا ہو) تک اٹھائیں، ’’اللہ اکبر‘‘ کہیں اور ہاتھ ادب سے باندھ لیں (دایاں بائیں پر)۔",
          },
          {
            en: "2. Qiyam (Standing Recitation): Silently recite Sana (Subhanakallahumma…), then Ta‘awwudh (A‘udhu billah…), Tasmiyah (Bismillah…), Surah Al-Fatihah, and a short surah or verses (in the first two rak‘ahs of Fard).",
            ur: "٢۔ قیام (تلاوت): آہستہ ثناء (سبحانک اللهم…)، تعوذ (اعوذ باللہ…)، تسمیہ (بسم اللہ…)، پھر سورۃ الفاتحہ اور کوئی چھوٹی سورۃ یا آیات پڑھیں (فرض کی پہلی دو رکعتوں میں)۔",
          },
          {
            en: "3. Ruku (Bowing): Say “Allahu Akbar” and bow forward with a straight back, placing your hands firmly on your knees. Stay still and say “Subhana Rabbiyal-‘Azim” three times.",
            ur: "٣۔ رکوع: ’’اللہ اکبر‘‘ کہہ کر کمر سیدھی رکھتے ہوئے جھکیں اور ہاتھ گھٹنوں پر رکھیں۔ اطمینان سے تین بار ’’سبحان ربی العظیم‘‘ پڑھیں۔",
          },
          {
            en: "4. Qawmah (Rising Upright): Stand straight again saying “Sami‘ Allahu liman hamidah,” then softly say “Rabbana wa lakal-hamd.” Pause peacefully.",
            ur: "٤۔ قومہ (سیدھے کھڑا ہونا): ’’سمع اللہ لمن حمدہ‘‘ کہتے ہوئے سیدھے کھڑے ہو جائیں اور پھر ’’ربنا ولک الحمد‘‘ کہیں۔ لمحہ بھر ٹھہریں۔",
          },
          {
            en: "5. First Sujud (Prostration): Say “Allahu Akbar” and go down gently placing knees, hands, nose and forehead firmly on the ground (elbows lifted off the floor). Say “Subhana Rabbiyal-A‘la” three times.",
            ur: "٥۔ پہلا سجدہ: ’’اللہ اکبر‘‘ کہہ کر نرمی سے گھٹنے، ہاتھ، ناک اور پیشانی زمین پر رکھیں (کہنیاں زمین سے اٹھی رہیں)۔ اطمینان سے تین بار ’’سبحان ربی الاعلیٰ‘‘ پڑھیں۔",
          },
          {
            en: "6. Jalsah (Sitting Between Sujud): Say “Allahu Akbar,” sit upright calmly with hands on your thighs, and say “Rabbighfir li” (O my Lord, forgive me).",
            ur: "٦۔ جلسہ (دونوں سجدوں کے درمیان بیٹھنا): ’’اللہ اکبر‘‘ کہہ کر سیدھے بیٹھیں، ہاتھ رانوں پر رکھیں اور ’’رب اغفرلی‘‘ (اے میرے رب مجھے بخش دے) کہیں۔",
          },
          {
            en: "7. Second Sujud: Say “Allahu Akbar” and make a second prostration just like the first, saying “Subhana Rabbiyal-A‘la” three times. This completes ONE full rak‘ah!",
            ur: "٧۔ دوسرا سجدہ: ’’اللہ اکبر‘‘ کہہ کر پہلے کی طرح دوسرا سجدہ کریں اور تین بار ’’سبحان ربی الاعلیٰ‘‘ پڑھیں۔ اس طرح ایک مکمل رکعت پوری ہوئی!",
          },
          {
            en: "8. Qa‘dah & Salam (Ending the Prayer): After the second rak‘ah sit for Tashahhud (At-tahiyyatu…). In the final sitting recite Tashahhud, Durood Ibrahim and a prophetic dua (such as Rabbana atina…). Then turn your face right saying “Assalamu alaikum wa rahmatullah,” and left saying the same words.",
            ur: "٨۔ قعدہ اور سلام (نماز کا اختتام): دوسری رکعت کے بعد بیٹھ کر تشہد (التحیات…) پڑھیں۔ آخری قعدے میں تشہد، درود ابراہیم اور دعا (مثلاً ربنا آتنا…) پڑھیں۔ پھر دائیں اور بائیں منہ پھیر کر ’’السلام علیکم ورحمۃ اللہ‘‘ کہہ کر نماز مکمل کریں۔",
          },
        ],
      },
      {
        t: "p",
        text: {
          en: "Learning Note: Small details such as exactly where to fold the hands, whether to recite quietly behind an imam, or saying Ameen softly/aloud differ slightly among recognised Islamic schools (Hanafi, Shafi‘i, Maliki, Hanbali). Always practise the complete prayer alongside your parents or a qualified teacher!",
          ur: "سیکھنے کا نوٹ: ہاتھ باندھنے کی جگہ، امام کے پیچھے قراءت اور آمین آہستہ یا بلند کہنے جیسی جزئیات معتبر فقہی مکاتب (حنفی، شافعی، مالکی، حنبلی) میں مختلف ہیں۔ مکمل نماز ہمیشہ والدین یا مستند استاد کے سامنے پڑھ کر پختہ کریں!",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Practise going slowly through Qiyam, Ruku, Qawmah, Sujud, Jalsah and Salam with an adult watching.",
            ur: "کسی بڑے کی موجودگی میں قیام، رکوع، قومہ، سجدہ، جلسہ اور سلام کی آہستہ آہستہ مشق کرو۔",
          },
        ],
      },
    ],
  },

  /* -------------------------------- 5.17 -------------------------------- */
  {
    kind: "content",
    topic: "5.17",
    title: {
      en: "5.17 Words & Meanings Recited in Namaz",
      ur: "٥.١٧ نماز کے الفاظ اور اُن کے معنی",
    },
    blocks: [
      { t: "h", text: { en: "Know What You Are Saying to Allah", ur: "سمجھو کہ تم اللہ سے کیا کہہ رہے ہو" } },
      {
        t: "p",
        text: {
          en: "When we understand the words of Namaz, our hearts wake up! Instead of rushing through sounds we do not recognise, we feel like we are truly talking to Allah with love and respect. Learn one phrase each week until you know them all.",
          ur: "جب ہم نماز کے الفاظ کا مطلب سمجھ لیتے ہیں تو ہمارا دل جاگ جاتا ہے! صرف آواز دہرانے کے بجائے ہمیں محسوس ہوتا ہے کہ ہم واقعی محبت اور ادب سے اللہ سے بات کر رہے ہیں۔ ہر ہفتے ایک جملے کا ترجمہ یاد کریں۔",
        },
      },
      {
        t: "table",
        head: [
          { en: "Arabic", ur: "عربی" },
          { en: "When Recited", ur: "کب پڑھتے ہیں" },
          { en: "Meaning", ur: "مطلب" },
        ],
        rows: [
          [
            { en: "اللَّهُ أَكْبَرُ (Allahu Akbar)", ur: "اللَّهُ أَكْبَرُ" },
            { en: "Beginning & changing postures", ur: "شروع اور حرکت بدلتے وقت" },
            { en: "Allah is the Greatest (greater than everything else).", ur: "اللہ سب سے بڑا ہے (ہر چیز سے بڑا)۔" },
          ],
          [
            { en: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ (Sana)", ur: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ" },
            { en: "Start of first rak‘ah", ur: "پہلی رکعت کے شروع میں" },
            { en: "Glory and praise be to You, O Allah; blessed is Your name.", ur: "اے اللہ تو پاک ہے اپنی تعریف کے ساتھ، تیرا نام بابرکت ہے۔" },
          ],
          [
            { en: "سُبْحَانَ رَبِّيَ الْعَظِيمِ", ur: "سُبْحَانَ رَبِّيَ الْعَظِيمِ" },
            { en: "In Ruku (bowing)", ur: "رکوع میں" },
            { en: "Glory be to my Lord, the Most Great.", ur: "پاک ہے میرا رب جو عظمت والا ہے۔" },
          ],
          [
            { en: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ", ur: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ" },
            { en: "Rising from Ruku", ur: "رکوع سے اٹھتے وقت" },
            { en: "Allah hears whoever praises Him.", ur: "اللہ نے اُس کی سن لی جس نے اُس کی تعریف کی۔" },
          ],
          [
            { en: "رَبَّنَا وَلَكَ الْحَمْدُ", ur: "رَبَّنَا وَلَكَ الْحَمْدُ" },
            { en: "Standing upright (Qawmah)", ur: "قومہ میں" },
            { en: "Our Lord, to You belongs all praise.", ur: "اے ہمارے رب، تمام تعریفیں تیرے لیے ہیں۔" },
          ],
          [
            { en: "سُبْحَانَ رَبِّيَ الْأَعْلَىٰ", ur: "سُبْحَانَ رَبِّيَ الْأَعْلَىٰ" },
            { en: "In Sujud (prostration)", ur: "سجدے میں" },
            { en: "Glory be to my Lord, the Most High.", ur: "پاک ہے میرا رب جو سب سے بلند ہے۔" },
          ],
          [
            { en: "رَبِّ اغْفِرْ لِي", ur: "رَبِّ اغْفِرْ لِي" },
            { en: "Sitting between two Sujud", ur: "دونوں سجدوں کے درمیان" },
            { en: "O my Lord, forgive me.", ur: "اے میرے رب، مجھے معاف فرما دے۔" },
          ],
          [
            { en: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", ur: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ" },
            { en: "Ending prayer (Salam)", ur: "نماز کے آخر میں سلام" },
            { en: "May Allah’s peace and mercy be upon you.", ur: "تم پر اللہ کی سلامتی اور رحمت ہو۔" },
          ],
        ],
      },
      {
        t: "ayah",
        ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        ref: { en: "Surah Al-Fatihah 1:5", ur: "سورۃ الفاتحہ ١:٥" },
        text: {
          en: "“You alone we worship, and You alone we ask for help.”",
          ur: "’’ہم صرف تیری ہی عبادت کرتے ہیں اور تجھی سے مدد مانگتے ہیں۔‘‘",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Pick two phrases from the table above and teach their meanings to a sibling or friend.",
            ur: "اوپر کی فہرست سے دو جملوں کا ترجمہ یاد کر کے بہن بھائی یا دوست کو سکھاؤ۔",
          },
          {
            en: "Whenever you say “Sujud” tasbih tonight, remember you are closest to Allah while prostrating!",
            ur: "آج سجدے میں تسبیح پڑھتے وقت یاد رکھنا کہ بندہ سجدے میں اللہ کے سب سے قریب ہوتا ہے!",
          },
        ],
      },
    ],
  },

  /* -------------------------------- 5.18 -------------------------------- */
  {
    kind: "content",
    topic: "5.18",
    title: {
      en: "5.18 Jama‘ah, Masjid Manners & Jumu‘ah",
      ur: "٥.١٨ باجماعت نماز، مسجد کے آداب اور جمعہ",
    },
    blocks: [
      { t: "h", text: { en: "Praying Together as One Ummah", ur: "ایک امت بن کر ساتھ نماز پڑھنا" } },
      {
        t: "img",
        src: architecture,
        side: "left",
        alt: {
          en: "Beautiful historic masjid courtyard with calm arches",
          ur: "خوبصورت تاریخی مسجد کا پُرسکون صحن اور محرابیں",
        },
      },
      {
        t: "p",
        text: {
          en: "Praying together in congregation (Jama‘ah) is one of the most wonderful blessings of Islam. Whether at the masjid or together at home with your family, standing side by side teaches equality, unity, patience and love. Rich and poor, young and old, all bow together before One Allah.",
          ur: "باجماعت نماز پڑھنا اسلام کی ایک بہت خوبصورت نعمت ہے۔ چاہے مسجد میں ہو یا گھر میں والدین کے ساتھ، ساتھ کھڑے ہونا برابری، اتحاد، صبر اور محبت سکھاتا ہے۔ امیر اور غریب، چھوٹے اور بڑے سب ایک ہی اللہ کے سامنے ایک صف میں جھکتے ہیں۔",
        },
      },
      {
        t: "hadith",
        ref: { en: "Sahih al-Bukhari 645; Sahih Muslim 650", ur: "صحیح البخاری ٦٤٥؛ صحیح مسلم ٦٥٠" },
        text: {
          en: "The Prophet ﷺ said: “Prayer in congregation (Jama‘ah) is twenty-seven times more rewarding than prayer offered alone.”",
          ur: "نبی کریم ﷺ نے فرمایا: ’’باجماعت نماز اکیلے نماز پڑھنے سے ستائیس گنا زیادہ اجر رکھتی ہے۔‘‘",
        },
      },
      { t: "h", text: { en: "Good Manners in the Masjid", ur: "مسجد کے بہترین آداب" } },
      {
        t: "list",
        items: [
          {
            en: "Enter calmly with your right foot saying Bismillah and the dua for entering the masjid.",
            ur: "دایاں پاؤں پہلے رکھ کر سکون سے داخل ہوں، بسم اللہ اور مسجد میں داخل ہونے کی دعا پڑھیں۔",
          },
          {
            en: "Walk quietly — never run, shout, push others, or step in front of someone who is praying.",
            ur: "آہستہ چلیں — دوڑیں، شور مچائیں، دھکا دیں یا کسی نمازی کے آگے سے ہرگز نہ گزریں۔",
          },
          {
            en: "Keep the masjid tidy: place shoes neatly on the rack and silence any phones or devices.",
            ur: "مسجد صاف رکھیں: جوتے ترتیب سے ریک میں رکھیں اور موبائل یا دیگر آلات خاموش کر دیں۔",
          },
          {
            en: "Straighten the rows (saff): stand shoulder to shoulder and follow the Imam calmly — never rush ahead of the Imam.",
            ur: "صفیں سیدھی رکھیں: کندھے سے کندھا ملا کر کھڑے ہوں اور امام کی پیروی کریں — امام سے آگے نہ بڑھیں۔",
          },
          {
            en: "If you arrive late, quietly join the Imam in whatever position they are in, and ask your teacher how to finish any missed rak‘ah afterwards.",
            ur: "اگر دیر سے پہنچیں تو خاموشی سے امام کی موجودہ حالت میں شامل ہو جائیں، اور بعد میں چھوٹی ہوئی رکعت مکمل کرنے کا طریقہ استاد سے سیکھیں۔",
          },
        ],
      },
      {
        t: "p",
        text: {
          en: "About Jumu‘ah (Friday Prayer): Friday is the weekly celebration day (Eid) for Muslims! On Friday at Zuhr time, adults gather at the masjid for a special Khutbah (sermon) followed by 2 fard rak‘ahs in Jama‘ah. On Fridays we take a bath (ghusl), wear clean clothes, clip our nails, listen quietly to the Khutbah and send lots of Durood upon Prophet Muhammad ﷺ.",
          ur: "جمعہ کی نماز کا تعارف: جمعہ مسلمانوں کے لیے ہفتہ وار خوشی (عید) کا دن ہے! جمعہ کے دن ظہر کے وقت مسلمان مسجد میں جمع ہوتے ہیں جہاں خطبہ سننے کے بعد دو رکعت فرض جماعت سے ادا کی جاتی ہیں۔ جمعہ کو غسل کرنا، صاف کپڑے پہننا، ناخن تراشنا، خاموشی سے خطبہ سننا اور نبی ﷺ پر کثرت سے درود بھیجنا بہت بابرکت اعمال ہیں۔",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Pray at least one prayer in Jama‘ah with your family at home or at the masjid this week.",
            ur: "اِس ہفتے کم از کم ایک نماز گھر والوں یا مسجد کے ساتھ جماعت سے ادا کرو۔",
          },
          {
            en: "Help tidy shoes or straighten a prayer mat next time you visit the masjid.",
            ur: "اگلی بار مسجد جاتے وقت جوتے درست رکھنے یا جائے نماز بچھانے میں مدد کرو۔",
          },
        ],
      },
    ],
  },

  /* -------------------------------- 5.19 -------------------------------- */
  {
    kind: "content",
    topic: "5.19",
    title: {
      en: "5.19 Khushu‘ (Focus), Mistakes & Daily Practice",
      ur: "٥.١٩ خشوع، عام غلطیاں اور روزانہ کی مشق",
    },
    blocks: [
      { t: "h", text: { en: "Bringing Your Heart into Prayer", ur: "نماز میں دل کو حاضر رکھنا" } },
      {
        t: "img",
        src: childrenMadinah,
        side: "right",
        alt: {
          en: "Children growing in faith with smiles and kindness",
          ur: "محبت اور خوشی سے دین سیکھتے ہوئے بچے",
        },
      },
      {
        t: "p",
        text: {
          en: "Khushu‘ means humility, stillness and calm attention before Allah. Imagine speaking to a wise king—you would stand politely and listen carefully. How much more careful should we be when speaking to the King of all kings! Even if your mind wanders during prayer, do not feel bad; simply smile inside and gently bring your attention back to the words you are reciting.",
          ur: "خشوع کا مطلب اللہ کے سامنے عاجزی، اطمینان اور توجہ کے ساتھ کھڑا ہونا ہے۔ ذرا سوچیں اگر آپ کسی بڑے بادشاہ سے بات کریں تو کتنے ادب سے کھڑے ہوں گے؛ تو پھر سب بادشاہوں کے مالک سے گفتگو میں کتنا ادب ہونا چاہیے! اگر نماز کے دوران ذہن کہیں اور چلا جائے تو پریشان نہ ہوں، نرمی سے توجہ واپس تلاوت کی طرف لے آئیں۔",
        },
      },
      {
        t: "table",
        head: [
          { en: "Common Mistake to Avoid", ur: "اِس غلطی سے بچیں" },
          { en: "Better Way to Pray", ur: "بہتر طریقہ" },
        ],
        rows: [
          [
            { en: "Rushing through movements like a race.", ur: "دوڑ کی طرح جلدی جلدی رکوع و سجدہ کرنا۔" },
            { en: "Pause calmly for at least one breath in every posture.", ur: "ہر رکن میں کم از کم ایک سانس کے برابر اطمینان سے ٹھہریں۔" },
          ],
          [
            { en: "Looking around the room or fidgeting with clothes.", ur: "اِدھر اُدھر دیکھنا یا کپڑوں سے کھیلنا۔" },
            { en: "Keep eyes resting gently on the place of sujud.", ur: "نظریں نرمی سے سجدے کی جگہ پر رکھیں۔" },
          ],
          [
            { en: "Raising the forehead before finishing the tasbih or moving before the Imam.", ur: "تسبیح سے پہلے سر اٹھانا یا امام سے پہلے حرکت کرنا۔" },
            { en: "Finish each phrase calmly and wait for the Imam’s takbir.", ur: "ہر تسبیح اطمینان سے پڑھیں اور امام کی تکبیر کا انتظار کریں۔" },
          ],
          [
            { en: "Feeling shy to ask about a mistake or giving up if you miss a prayer.", ur: "غلطی پر پوچھنے سے شرم کرنا یا ایک نماز چھوٹنے پر ہمت ہار دینا۔" },
            { en: "Ask your teacher kindly and start fresh with the very next prayer!", ur: "استاد سے بے جھجک پوچھیں اور اگلی نماز نئے جذبے سے ادا کریں!" },
          ],
        ],
      },
      {
        t: "ayah",
        ar: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ",
        ref: { en: "Surah Al-Mu’minun 23:1–2", ur: "سورۃ المؤمنون ٢٣:١–٢" },
        text: {
          en: "“Successful indeed are the believers — those who offer their prayers with humble focus (khushu‘).”",
          ur: "’’یقیناً کامیاب ہو گئے وہ ایمان والے جو اپنی نماز میں عاجزی اور توجہ (خشوع) رکھتے ہیں۔‘‘",
        },
      },
      {
        t: "story",
        title: { en: "The Companion Who Prayed Calmly", ur: "اطمینان سے نماز پڑھنے کی تلقین" },
        text: {
          en: "Once a man came into the masjid and prayed very quickly, pecking the ground in sujud without pausing. The Prophet ﷺ kindly asked him to pray again three times so he would learn! Then the Prophet ﷺ gently taught him the secret of a beautiful prayer: pause calmly when standing, pause calmly in ruku, pause calmly standing up again, and pause calmly in every sujud until the whole body settles. (Sahih al-Bukhari 757)",
          ur: "ایک مرتبہ ایک شخص نے مسجد میں آ کر بہت جلدی جلدی نماز پڑھی اور ٹھہرے بغیر سجدے کیے۔ نبی کریم ﷺ نے اُسے سکھانے کے لیے نرمی سے تین بار نماز دوبارہ پڑھنے کو کہا! پھر آپ ﷺ نے نہایت محبت سے خوبصورت نماز کا راز سکھایا: قیام میں، رکوع میں، قومہ میں اور ہر سجدے میں اتنی دیر ٹھہرو کہ جسم مکمل طور پر پرسکون ہو جائے۔ (صحیح البخاری ٧٥٧)",
        },
      },
      {
        t: "apply",
        items: [
          {
            en: "Daily Namaz Checklist: Did I make wudu carefully, pray without rushing, understand at least one Arabic phrase, and say dua after salam?",
            ur: "روزانہ جائزہ: کیا میں نے دھیان سے وضو کیا، سکون سے نماز پڑھی، کم از کم ایک جملے کا ترجمہ سمجھا، اور سلام کے بعد دعا مانگی؟",
          },
          {
            en: "Remember Allah’s mercy: If someone is ill, travelling or has a special circumstance, Islamic rulings are gentle and easy—always ask a parent or trusted scholar privately.",
            ur: "اللہ کی رحمت یاد رکھیں: بیماری، سفر یا کسی خاص مجبوری میں اسلام نے آسانی دی ہے—ہمیشہ والدین یا مستند استاد سے نجی طور پر رہنمائی لیں۔",
          },
        ],
      },
    ],
  },
];
