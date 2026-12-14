const offices = [
  [
    "Yangon",
    "ရန်ကုန်",
    16.80528,
    96.15611,
    "No. 197(A), Ingyin Myaing (1) Street, 23 Quarter, Thuwunna, Thingangyun Township, Yangon Region, Myanmar",
    "အမှတ် ၁၉၇(က)၊ အင်ကြင်းမြိုင် (၁) လမ်း၊ ၂၃ ရပ်ကွက်၊ သုဝဏ္ဏ၊ သင်္ဃန်းကျွန်းမြို့နယ်၊ ရန်ကုန်တိုင်း",
  ],
  [
    "Myawaddy",
    "မြဝတီ",
    16.68778,
    98.50833,
    "No. 6 Ward, corner of Bogyoke Chit Thu Street and Myingyan 25th Street, Myawaddy",
    "အမှတ် ၆ ရပ်ကွက်၊ ဗိုလ်ချုပ်ချစ်သူလမ်းနှင့် မြင်းခြံ ၂၅ လမ်းထောင့်၊ မြဝတီ",
  ],
  [
    "Ranong",
    "ရနောင်း",
    9.96583,
    98.63472,
    "Kitpaisarn Khao Nang Hong Pier, Pak Nam, Mueang Ranong District, Ranong 85000, Thailand",
    "ရနောင်း၊ Pak Nam၊ Kitpaisarn Khao Nang Hong ဆိပ်ခံတံတား၊ ထိုင်းနိုင်ငံ ၈၅၀၀၀",
  ],
  [
    "Kawthaung",
    "ကော့သောင်း",
    9.9833,
    98.5512,
    "Supa One House, Shwe Min Wun Central Road, in front of Garden Hotel, Kawthaung",
    "Supa One House၊ ရွှေမင်းဝံ ဗဟိုလမ်း၊ Garden Hotel ရှေ့၊ ကော့သောင်း",
  ],
];
export const locations = offices.map(
  ([en, mm, latitude, longitude, address, translated], i) => ({
    id: "location-" + (i + 1),
    number: i + 1,
    name: { en, mm },
    city: { en, mm },
    latitude,
    longitude,
    address: { en: address, mm: translated },
    phone: "",
    country: i === 2 ? "thailand" : "myanmar",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(address),
  }),
);
