export type NumEntry = {
  value: number;
  ar: string;
  english: string;
  translit: string;
  arabicWord: string;
  urdu: string;
  note: { en: string; ur: string };
  group: "digit" | "teen" | "big";
};

export const arabicNumbers: NumEntry[] = [
  { value: 0, ar: "٠", english: "Zero", translit: "sifr", arabicWord: "صِفْر", urdu: "صفر (٠)", group: "digit", note: { en: "A small dot — the Arabic zero.", ur: "ایک چھوٹا نقطہ — عربی صفر۔" } },
  { value: 1, ar: "١", english: "One", translit: "wahid", arabicWord: "وَاحِد", urdu: "ایک (١)", group: "digit", note: { en: "One straight stroke, like alif.", ur: "ایک سیدھا خط، الف کی طرح۔" } },
  { value: 2, ar: "٢", english: "Two", translit: "ithnan", arabicWord: "اِثْنَان", urdu: "دو (٢)", group: "digit", note: { en: "Looks like a tick turned upside down.", ur: "الٹے نشان جیسا لگتا ہے۔" } },
  { value: 3, ar: "٣", english: "Three", translit: "thalatha", arabicWord: "ثَلَاثَة", urdu: "تین (٣)", group: "digit", note: { en: "Three little peaks in one shape.", ur: "ایک شکل میں تین چھوٹی چوٹیاں۔" } },
  { value: 4, ar: "٤", english: "Four", translit: "arba'a", arabicWord: "أَرْبَعَة", urdu: "چار (٤)", group: "digit", note: { en: "Like a small flag on a pole.", ur: "چھوٹے جھنڈے جیسا۔" } },
  { value: 5, ar: "٥", english: "Five", translit: "khamsa", arabicWord: "خَمْسَة", urdu: "پانچ (٥)", group: "digit", note: { en: "A neat little circle.", ur: "ایک صاف چھوٹا دائرہ۔" } },
  { value: 6, ar: "٦", english: "Six", translit: "sitta", arabicWord: "سِتَّة", urdu: "چھ (٦)", group: "digit", note: { en: "Like the English 7 turned around.", ur: "انگریزی ٧ کی الٹی شکل۔" } },
  { value: 7, ar: "٧", english: "Seven", translit: "sab'a", arabicWord: "سَبْعَة", urdu: "سات (٧)", group: "digit", note: { en: "A open V shape.", ur: "کھلی V جیسی شکل۔" } },
  { value: 8, ar: "٨", english: "Eight", translit: "thamaniya", arabicWord: "ثَمَانِيَة", urdu: "آٹھ (٨)", group: "digit", note: { en: "An upside-down 7 — the mirror of ٧.", ur: "٧ کی الٹی شکل۔" } },
  { value: 9, ar: "٩", english: "Nine", translit: "tis'a", arabicWord: "تِسْعَة", urdu: "نو (٩)", group: "digit", note: { en: "Same as the English 9.", ur: "انگریزی ٩ جیسا۔" } },
  { value: 10, ar: "١٠", english: "Ten", translit: "'ashara", arabicWord: "عَشَرَة", urdu: "دس (١٠)", group: "digit", note: { en: "One and zero together.", ur: "ایک اور صفر ساتھ۔" } },

  { value: 11, ar: "١١", english: "Eleven", translit: "ahada 'ashar", arabicWord: "أَحَدَ عَشَر", urdu: "گیارہ (١١)", group: "teen", note: { en: "Two alif-like strokes.", ur: "دو الف جیسے خط۔" } },
  { value: 12, ar: "١٢", english: "Twelve", translit: "ithna 'ashar", arabicWord: "اِثْنَا عَشَر", urdu: "بارہ (١٢)", group: "teen", note: { en: "The 12th of Rabi' al-Awwal is written like this.", ur: "١٢ ربیع الاول ایسے لکھا جاتا ہے۔" } },
  { value: 13, ar: "١٣", english: "Thirteen", translit: "thalatha 'ashar", arabicWord: "ثَلَاثَةَ عَشَر", urdu: "تیرہ (١٣)", group: "teen", note: { en: "One then three.", ur: "پہلے ایک پھر تین۔" } },
  { value: 14, ar: "١٤", english: "Fourteen", translit: "arba'ata 'ashar", arabicWord: "أَرْبَعَةَ عَشَر", urdu: "چودہ (١٤)", group: "teen", note: { en: "Night of the full moon is the 14th.", ur: "چودھویں رات چاند مکمل ہوتا ہے۔" } },
  { value: 15, ar: "١٥", english: "Fifteen", translit: "khamsata 'ashar", arabicWord: "خَمْسَةَ عَشَر", urdu: "پندرہ (١٥)", group: "teen", note: { en: "Half of thirty.", ur: "تیس کا آدھا۔" } },
  { value: 20, ar: "٢٠", english: "Twenty", translit: "'ishrun", arabicWord: "عِشْرُون", urdu: "بیس (٢٠)", group: "teen", note: { en: "Two and a zero.", ur: "دو اور صفر۔" } },
  { value: 30, ar: "٣٠", english: "Thirty", translit: "thalathun", arabicWord: "ثَلَاثُون", urdu: "تیس (٣٠)", group: "teen", note: { en: "The Quran has 30 paras (juz).", ur: "قرآن میں ٣٠ پارے ہیں۔" } },

  { value: 100, ar: "١٠٠", english: "One Hundred", translit: "mi'ah", arabicWord: "مِائَة", urdu: "سو (١٠٠)", group: "big", note: { en: "One with two zeros.", ur: "ایک کے ساتھ دو صفر۔" } },
  { value: 114, ar: "١١٤", english: "One Hundred Fourteen", translit: "mi'ah wa arba'ata 'ashar", arabicWord: "مِائَة وَأَرْبَعَةَ عَشَر", urdu: "ایک سو چودہ (١١٤)", group: "big", note: { en: "The number of surahs in the Quran.", ur: "قرآن کی سورتوں کی تعداد۔" } },
  { value: 558, ar: "٥٥٨", english: "Five Hundred Fifty Eight", translit: "khamsu mi'ah wa thamaniyah wa khamsun", arabicWord: "خَمْسُمِائَة وَثَمَانِيَة وَخَمْسُون", urdu: "پانچ سو اٹھاون (٥٥٨)", group: "big", note: { en: "A common Indo-Pak ruku count; editions vary.", ur: "برصغیر میں معروف رکوع کا شمار؛ نسخوں میں فرق ہوتا ہے۔" } },
  { value: 1120, ar: "١١٢٠", english: "One Thousand One Hundred Twenty", translit: "alf wa mi'ah wa 'ishrun", arabicWord: "أَلْف وَمِائَة وَعِشْرُون", urdu: "ایک ہزار ایک سو بیس (١١٢٠)", group: "big", note: { en: "A larger number for practising place value; page counts vary by edition.", ur: "بڑے عدد کی مشق؛ مصحف کے صفحات کی تعداد نسخے کے مطابق بدلتی ہے۔" } },
  { value: 6236, ar: "٦٢٣٦", english: "Six Thousand Two Hundred Thirty Six", translit: "sittatu alaf wa mi'atan wa sittah wa thalathun", arabicWord: "سِتَّة آلَاف وَمِائَتَان وَسِتَّة وَثَلَاثُون", urdu: "چھ ہزار دو سو چھتیس (٦٢٣٦)", group: "big", note: { en: "The ayah count in the common Kufan numbering tradition.", ur: "معروف کوفی طریقۂ شمار میں آیات کی تعداد۔" } },
];

export const numberGroups = [
  { id: "all", label: { en: "All Numbers", ur: "تمام اعداد" } },
  { id: "digit", label: { en: "0 to 10 (Digits)", ur: "٠ تا ١٠" } },
  { id: "teen", label: { en: "11 to 30", ur: "١١ تا ٣٠" } },
  { id: "big", label: { en: "Big Quranic Numbers", ur: "بڑے قرآنی اعداد" } },
] as const;
