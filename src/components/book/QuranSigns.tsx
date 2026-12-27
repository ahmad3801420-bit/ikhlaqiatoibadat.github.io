import type { Lang } from '@/lib/store';
export function QuranSigns({ lang }: { lang: Lang }) {
 const en=lang==='en';
 return <div className="quran-signs">
  <p>{en?'Ruku markers organise groups of related verses. In many Indo-Pak mushafs, a stylised ع (ain) appears in the margin. It is not the sajdah sign and does not make bowing obligatory.':'رکوع کے نشان متعلقہ آیات کو حصوں میں ترتیب دیتے ہیں۔ برصغیر کے بہت سے مصاحف میں حاشیے پر ع ہوتا ہے۔ یہ سجدے کا نشان نہیں اور اس پر رکوع کرنا لازم نہیں۔'}</p>
  <h3>{en?'Three Numbers Around the Ruku Sign':'رکوع کے نشان کے تین نمبر'}</h3>
  <div className="ruku-explainer">
   <div className="ruku-symbol" aria-label="Example ruku marker"><span className="ruku-top arabic">٢</span><span className="ruku-ain arabic">ع</span><span className="ruku-middle arabic">٨</span><span className="ruku-bottom arabic">٢</span></div>
   <dl className="ruku-labels"><div><dt>{en?'Top · ٢ (2)':'اوپر · ٢'}</dt><dd>{en?'The number of this ruku within the surah. Here it is the second ruku.':'اس سورۃ میں رکوع کا نمبر؛ یہاں دوسرا رکوع ہے۔'}</dd></div><div><dt>{en?'Middle · ٨ (8)':'درمیان · ٨'}</dt><dd>{en?'How many ayahs are in this ruku. Here the section contains eight ayahs; it does not mean “ayah 8”.':'اس رکوع کی آیات کی تعداد؛ یہاں آٹھ آیات ہیں، یہ آیت نمبر آٹھ نہیں۔'}</dd></div><div><dt>{en?'Bottom · ٢ (2)':'نیچے · ٢'}</dt><dd>{en?'The number of this ruku within the current juz (para). Here it is the second ruku of the juz.':'موجودہ پارے میں اس رکوع کا نمبر؛ یہاں پارے کا دوسرا رکوع ہے۔'}</dd></div></dl>
  </div>
  <p className="edition-note">{en?'This is a common Indo-Pak convention. Layouts and ruku counts can vary by edition; check the legend in your mushaf with your teacher. The numbers shown here are a teaching example.':'یہ عام برصغیری طریقہ ہے۔ نسخوں میں ترتیب اور رکوع کی تعداد مختلف ہو سکتی ہے؛ اپنے مصحف کی وضاحت استاد کے ساتھ دیکھیں۔ یہ تعلیمی مثال ہے۔'}</p>
  <h3>{en?'The Ayah Circle: Which Verse Is It?':'آیت کا گول نشان: کون سی آیت؟'}</h3>
  <div className="ayah-example"><span className="ayah-round arabic" aria-label="Ayah number three">٣</span><div><p className="arabic" dir="rtl">الرَّحْمَٰنِ الرَّحِيمِ</p><p>{en?'Al-Fatihah · Ayah 3 (common numbering)':'الفاتحہ · آیت ٣ (معروف شمار)'}</p></div></div>
  <p>{en?'A decorative circle or rosette marks the END of an ayah. The number inside belongs to the verse just before the sign, counted within that surah. It is not the page, ruku or juz number. Numbering starts again in each surah. For example, ٣ after these words means the third ayah of Al-Fatihah. Rosette designs and verse numbering traditions may differ between editions.':'آیت کے آخر میں گول یا پھول نما نشان ہوتا ہے۔ اندر کا نمبر اسی سورۃ کی اُس آیت کا ہے جو نشان سے پہلے ختم ہوئی، نہ کہ صفحے، رکوع یا پارے کا نمبر۔ ہر سورۃ میں شمار دوبارہ شروع ہوتا ہے۔ ان الفاظ کے بعد ٣ کا مطلب الفاتحہ کی تیسری آیت ہے۔ مختلف نسخوں میں نشان اور شمار کا طریقہ بدل سکتا ہے۔'}</p>
  <h3>{en?'Pause Signs & Sajdah Are Different':'وقف اور سجدے کے نشان الگ ہیں'}</h3>
  <table><thead><tr><th>{en?'Sign':'نشان'}</th><th>{en?'Meaning':'مطلب'}</th></tr></thead><tbody>
   <tr><td className="arabic">م</td><td>{en?'Required stop (waqf lazim) to preserve the meaning; follow your teacher’s tajweed guidance.':'معنی محفوظ رکھنے کے لیے وقف لازم؛ استاد کی تجوید کی رہنمائی لیں۔'}</td></tr>
   <tr><td className="arabic">ج</td><td>{en?'Stopping or continuing is permissible.':'رکنا یا ملانا دونوں جائز ہیں۔'}</td></tr>
   <tr><td className="arabic">لا</td><td>{en?'Do not deliberately stop here; if breath runs out, learn where to restart correctly.':'یہاں جان بوجھ کر وقف نہ کریں؛ سانس ختم ہو تو درست جگہ سے دوبارہ شروع کرنا سیکھیں۔'}</td></tr>
   <tr><td className="arabic">۩</td><td>{en?'A sajdah marker, often also labelled سجدة in the margin. Ask your teacher about the rules of sajdah tilawah.':'سجدے کا نشان؛ حاشیے پر سجدۃ بھی لکھا ہوتا ہے۔ سجدۂ تلاوت کے احکام استاد سے سیکھیں۔'}</td></tr>
  </tbody></table>
 </div>;
}
