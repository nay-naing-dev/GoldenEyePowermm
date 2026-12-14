const copy = {
  nav: [
    ["Home", "About us", "Services", "Locations", "Contact"],
    ["ပင်မ", "အကြောင်း", "ဝန်ဆောင်မှုများ", "တည်နေရာများ", "ဆက်သွယ်ရန်"],
  ],
  sector: ["International trading & commerce", "နိုင်ငံတကာ ကုန်သွယ်ရေး"],
  intro: [
    "A Myanmar trading company with offices in Yangon, Myawaddy, Kawthaung and Ranong.",
    "ရန်ကုန်၊ မြဝတီ၊ ကော့သောင်းနှင့် ရနောင်းတွင် ရုံးများရှိသော မြန်မာကုန်သွယ်ရေးကုမ္ပဏီ။",
  ],
  explore: ["Explore our locations", "တည်နေရာများ ကြည့်ရန်"],
  contact: ["Contact us", "ဆက်သွယ်ရန်"],
  menu: ["Menu", "မီနူး"],
  skip: ["Skip to content", "အကြောင်းအရာသို့ သွားရန်"],
  profile: ["Company profile", "ကုမ္ပဏီအကြောင်း"],
  about: ["Trade across borders", "နယ်စပ်ဖြတ်ကျော် ကုန်သွယ်ရေး"],
  background: [
    "Our office directory spans Myanmar and southern Thailand. Find local addresses and contact our team for business enquiries.",
    "မြန်မာနိုင်ငံနှင့် ထိုင်းနိုင်ငံတောင်ပိုင်းရှိ ရုံးလိပ်စာများကို ကြည့်ရှုပြီး စီးပွားရေးကိစ္စများအတွက် ဆက်သွယ်နိုင်ပါသည်။",
  ],
  mission: ["Mission", "ရည်မှန်းချက်"],
  vision: ["Vision", "မျှော်မှန်းချက်"],
  pending: ["Awaiting company statement", "ကုမ္ပဏီ၏ ထုတ်ပြန်ချက် စောင့်ဆိုင်းဆဲ"],
  services: ["Our services", "ဝန်ဆောင်မှုများ"],
  draft: [
    "Proposed categories · scope awaiting company confirmation",
    "အဆိုပြုကဏ္ဍများ · ကုမ္ပဏီ၏ အတည်ပြုချက် စောင့်ဆိုင်းဆဲ",
  ],
  network: [
    "Our locations & trade network",
    "ကျွန်ုပ်တို့၏ တည်နေရာများနှင့် ကူးသန်းရောင်းဝယ်ရေးကွန်ရက်",
  ],
  atlas: ["Regional network", "ဒေသတွင်းကွန်ရက်"],
  note: [
    "Pins mark city centers. Lines illustrate connections between offices.",
    "အမှတ်များသည် မြို့လယ်နေရာများဖြစ်ပြီး မျဉ်းများသည် ရုံးများကြား ဆက်နွှယ်မှုကို သရုပ်ပြထားသည်။",
  ],
  directions: ["Directions to address", "ရုံးလိပ်စာသို့ လမ်းညွှန်"],
  office: ["Office", "ရုံး"],
  myanmar: ["Myanmar", "မြန်မာ"],
  thailand: ["Thailand", "ထိုင်း"],
  sea: ["Andaman Sea", "ကပ္ပလီပင်လယ်"],
  phone: ["Telephone", "ဖုန်း"],
  email: ["Email", "အီးမေးလ်"],
  social: ["Facebook link pending", "Facebook လင့်ခ် အတည်ပြုရန် ကျန်ရှိသည်"],
  photo: ["Shipping containers at a maritime terminal", "ဆိပ်ကမ်းရှိ ကုန်သေတ္တာများ"],
  networkLink: ["View office directory", "ရုံးလိပ်စာများ ကြည့်ရန်"],
  enquiry: ["Business enquiries", "လုပ်ငန်းဆိုင်ရာ စုံစမ်းရန်"],
};
export const translations = Object.fromEntries(
  ["en", "mm"].map((lang, i) => [
    lang,
    Object.fromEntries(
      Object.entries(copy).map(([key, pair]) => [key, pair[i]]),
    ),
  ]),
);
export const sections = ["home", "about", "services", "locations", "contact"];
