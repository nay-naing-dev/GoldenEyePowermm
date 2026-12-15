import { useLanguage } from "../hooks/useLanguage";

const questions = {
  en: [
    ["What does Golden Eye Myanmar do?", "Golden Eye Power Logistics arranges freight by air, land and sea, including delivery from Laem Chabang Port in Thailand to customers in Myanmar."],
    ["Can you help with customs clearance?", "We arrange clearance at major ports in Thailand and Myanmar and assist with import licensing."],
    ["Where can Thai-made goods be stored?", "Temporary storage is available at Ranong Port and in Myawaddy warehouses."],
  ],
  mm: [
    ["Golden Eye Myanmar က ဘာဝန်ဆောင်မှုတွေ ပေးပါသလဲ။", "Golden Eye Power Logistics သည် လေကြောင်း၊ ကုန်းလမ်းနှင့် ရေလမ်းတို့ဖြင့် ကုန်စည်ပို့ဆောင်ပေးပြီး ထိုင်းနိုင်ငံ လမ်ချဘန်ဆိပ်ကမ်းမှ မြန်မာနိုင်ငံရှိ ဖောက်သည်ထံအရောက် ပို့ဆောင်ပေးပါသည်။"],
    ["အကောက်ခွန်ရှင်းလင်းပေးပါသလား။", "ထိုင်းနှင့် မြန်မာနိုင်ငံရှိ အဓိကဆိပ်ကမ်းများတွင် အကောက်ခွန်ရှင်းလင်းပေးပြီး သွင်းကုန်လိုင်စင်ကိစ္စများကို ကူညီပေးပါသည်။"],
    ["ထိုင်းနိုင်ငံထုတ် ပစ္စည်းများကို ဘယ်မှာ သိုလှောင်နိုင်ပါသလဲ။", "ရနောင်းဆိပ်ကမ်းနှင့် မြဝတီဂိုဒေါင်များတွင် ယာယီသိုလှောင်နိုင်ပါသည်။"],
  ],
};

export default function FAQ() {
  const { lang } = useLanguage();
  return (
    <section id="faq" className="inner section faq" aria-labelledby="faq-title">
      <h2 id="faq-title">{lang === "en" ? "Frequently asked questions" : "မေးလေ့ရှိသော မေးခွန်းများ"}</h2>
      {questions[lang].map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}
