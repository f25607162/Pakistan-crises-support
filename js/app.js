const chatWindow = document.getElementById("chatWindow");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");
const chatStatus = document.getElementById("chatStatus");
const statusText = document.getElementById("statusText");

let userLocation = null;
let awaitingLocation = false;
let conversationState = {
  topic: null,
  scenario: {},
  step: 0
};

let lastTopic = null;

const emergencyContacts = {
  punjab: {
    rescue: "1122",
    police: "15",
    ambulance: "1122",
    fire: "16",
    pdma: "042-99203051",
    hospitals: "Jinnah Hospital: 042-99231171, Services Hospital: 042-99210085"
  },
  sindh: {
    rescue: "1122",
    police: "15",
    ambulance: "115 (Edhi) / 1122",
    fire: "16",
    pdma: "021-99206274",
    hospitals: "Jinnah Hospital Karachi: 021-99215740, Civil Hospital: 021-99215740"
  },
  kpk: {
    rescue: "1122",
    police: "15",
    ambulance: "1122",
    fire: "16",
    pdma: "091-9212176",
    hospitals: "Lady Reading Hospital: 091-9211430, Khyber Teaching Hospital: 091-9216340"
  },
  balochistan: {
    rescue: "1122",
    police: "15",
    ambulance: "115 (Edhi)",
    fire: "16",
    pdma: "081-9202981",
    hospitals: "Sandeman Hospital: 081-9202546, Bolan Medical Complex: 081-2826841"
  },
  islamabad: {
    rescue: "1122",
    police: "15",
    ambulance: "1122",
    fire: "16",
    hospitals: "PIMS Hospital: 051-9261170, Polyclinic Hospital: 051-9218590"
  },
  azadkashmir: {
    rescue: "1122",
    police: "15",
    ambulance: "1122",
    fire: "16",
    sdma: "05822-920870",
    hospitals: "CMH Muzaffarabad: 05822-920262"
  }
};

// Starter list for location profiles; extend as needed.
const cityProfiles = [
  {
    id: "lahore",
    nameEn: "Lahore",
    nameUr: "لاہور",
    districtEn: "Lahore",
    districtUr: "لاہور",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["lahore", "لاہور"]
  },
  {
    id: "faisalabad",
    nameEn: "Faisalabad",
    nameUr: "فیصل آباد",
    districtEn: "Faisalabad",
    districtUr: "فیصل آباد",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["faisalabad", "فیصل آباد"]
  },
  {
    id: "rawalpindi",
    nameEn: "Rawalpindi",
    nameUr: "راولپنڈی",
    districtEn: "Rawalpindi",
    districtUr: "راولپنڈی",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["rawalpindi", "راولپنڈی"]
  },
  {
    id: "multan",
    nameEn: "Multan",
    nameUr: "ملتان",
    districtEn: "Multan",
    districtUr: "ملتان",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["multan", "ملتان"]
  },
  {
    id: "gujranwala",
    nameEn: "Gujranwala",
    nameUr: "گوجرانوالہ",
    districtEn: "Gujranwala",
    districtUr: "گوجرانوالہ",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["gujranwala", "گوجرانوالہ", "گجرانوالہ"]
  },
  {
    id: "sialkot",
    nameEn: "Sialkot",
    nameUr: "سیالکوٹ",
    districtEn: "Sialkot",
    districtUr: "سیالکوٹ",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["sialkot", "سیالکوٹ"]
  },
  {
    id: "gujrat",
    nameEn: "Gujrat",
    nameUr: "گجرات",
    districtEn: "Gujrat",
    districtUr: "گجرات",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["gujrat", "گجرات"]
  },
  {
    id: "sargodha",
    nameEn: "Sargodha",
    nameUr: "سرگودھا",
    districtEn: "Sargodha",
    districtUr: "سرگودھا",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["sargodha", "سرگودھا", "سرگودھا"]
  },
  {
    id: "bahawalpur",
    nameEn: "Bahawalpur",
    nameUr: "بہاولپور",
    districtEn: "Bahawalpur",
    districtUr: "بہاولپور",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["bahawalpur", "بہاولپور"]
  },
  {
    id: "rahim-yar-khan",
    nameEn: "Rahim Yar Khan",
    nameUr: "رحیم یار خان",
    districtEn: "Rahim Yar Khan",
    districtUr: "رحیم یار خان",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["rahim yar khan", "ryk", "رحیم یار خان"]
  },
  {
    id: "sahiwal",
    nameEn: "Sahiwal",
    nameUr: "ساہیوال",
    districtEn: "Sahiwal",
    districtUr: "ساہیوال",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["sahiwal", "ساہیوال"]
  },
  {
    id: "okara",
    nameEn: "Okara",
    nameUr: "اوکاڑہ",
    districtEn: "Okara",
    districtUr: "اوکاڑہ",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["okara", "اوکاڑہ"]
  },
  {
    id: "jhang",
    nameEn: "Jhang",
    nameUr: "جھنگ",
    districtEn: "Jhang",
    districtUr: "جھنگ",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["jhang", "جھنگ"]
  },
  {
    id: "kasur",
    nameEn: "Kasur",
    nameUr: "قصور",
    districtEn: "Kasur",
    districtUr: "قصور",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["kasur", "قصور"]
  },
  {
    id: "sheikhupura",
    nameEn: "Sheikhupura",
    nameUr: "شیخوپورہ",
    districtEn: "Sheikhupura",
    districtUr: "شیخوپورہ",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["sheikhupura", "شیخوپورہ"]
  },
  {
    id: "mandi-bahauddin",
    nameEn: "Mandi Bahauddin",
    nameUr: "منڈی بہاؤالدین",
    districtEn: "Mandi Bahauddin",
    districtUr: "منڈی بہاؤالدین",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["mandi bahauddin", "منڈی بہاؤالدین"]
  },
  {
    id: "chakwal",
    nameEn: "Chakwal",
    nameUr: "چکوال",
    districtEn: "Chakwal",
    districtUr: "چکوال",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["chakwal", "چکوال"]
  },
  {
    id: "attock",
    nameEn: "Attock",
    nameUr: "اٹک",
    districtEn: "Attock",
    districtUr: "اٹک",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["attock", "اٹک"]
  },
  {
    id: "dera-ghazi-khan",
    nameEn: "Dera Ghazi Khan",
    nameUr: "ڈیرہ غازی خان",
    districtEn: "Dera Ghazi Khan",
    districtUr: "ڈیرہ غازی خان",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["dera ghazi khan", "dg khan", "d g khan", "ڈیرہ غازی خان", "ڈی جی خان"]
  },
  {
    id: "mianwali",
    nameEn: "Mianwali",
    nameUr: "میانوالی",
    districtEn: "Mianwali",
    districtUr: "میانوالی",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["mianwali", "میانوالی"]
  },
  {
    id: "vehari",
    nameEn: "Vehari",
    nameUr: "وہاڑی",
    districtEn: "Vehari",
    districtUr: "وہاڑی",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["vehari", "وہاڑی"]
  },
  {
    id: "layyah",
    nameEn: "Layyah",
    nameUr: "لیہ",
    districtEn: "Layyah",
    districtUr: "لیہ",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["layyah", "لیہ"]
  },
  {
    id: "toba-tek-singh",
    nameEn: "Toba Tek Singh",
    nameUr: "ٹوبہ ٹیک سنگھ",
    districtEn: "Toba Tek Singh",
    districtUr: "ٹوبہ ٹیک سنگھ",
    provinceKey: "punjab",
    provinceEn: "Punjab",
    provinceUr: "پنجاب",
    aliases: ["toba tek singh", "ٹوبہ ٹیک سنگھ"]
  },
  {
    id: "karachi",
    nameEn: "Karachi",
    nameUr: "کراچی",
    districtEn: "Karachi",
    districtUr: "کراچی",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["karachi", "کراچی"]
  },
  {
    id: "hyderabad",
    nameEn: "Hyderabad",
    nameUr: "حیدرآباد",
    districtEn: "Hyderabad",
    districtUr: "حیدرآباد",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["hyderabad", "حیدرآباد"]
  },
  {
    id: "sukkur",
    nameEn: "Sukkur",
    nameUr: "سکھر",
    districtEn: "Sukkur",
    districtUr: "سکھر",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["sukkur", "سکھر"]
  },
  {
    id: "larkana",
    nameEn: "Larkana",
    nameUr: "لاڑکانہ",
    districtEn: "Larkana",
    districtUr: "لاڑکانہ",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["larkana", "لاڑکانہ"]
  },
  {
    id: "mirpurkhas",
    nameEn: "Mirpurkhas",
    nameUr: "میرپورخاص",
    districtEn: "Mirpurkhas",
    districtUr: "میرپورخاص",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["mirpurkhas", "mirpur khas", "میرپورخاص", "میرپور خاص"]
  },
  {
    id: "nawabshah",
    nameEn: "Nawabshah",
    nameUr: "نواب شاہ",
    districtEn: "Shaheed Benazirabad",
    districtUr: "شہید بینظیر آباد",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["nawabshah", "nawab shah", "shaheed benazirabad", "نواب شاہ", "شہید بینظیر آباد"]
  },
  {
    id: "khairpur",
    nameEn: "Khairpur",
    nameUr: "خیرپور",
    districtEn: "Khairpur",
    districtUr: "خیرپور",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["khairpur", "خیرپور"]
  },
  {
    id: "jacobabad",
    nameEn: "Jacobabad",
    nameUr: "جیکب آباد",
    districtEn: "Jacobabad",
    districtUr: "جیکب آباد",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["jacobabad", "جیکب آباد"]
  },
  {
    id: "shikarpur",
    nameEn: "Shikarpur",
    nameUr: "شکارپور",
    districtEn: "Shikarpur",
    districtUr: "شکارپور",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["shikarpur", "شکارپور"]
  },
  {
    id: "thatta",
    nameEn: "Thatta",
    nameUr: "ٹھٹھہ",
    districtEn: "Thatta",
    districtUr: "ٹھٹھہ",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["thatta", "ٹھٹھہ"]
  },
  {
    id: "badin",
    nameEn: "Badin",
    nameUr: "بدین",
    districtEn: "Badin",
    districtUr: "بدین",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["badin", "بدین"]
  },
  {
    id: "dadu",
    nameEn: "Dadu",
    nameUr: "دادو",
    districtEn: "Dadu",
    districtUr: "دادو",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["dadu", "دادو"]
  },
  {
    id: "umerkot",
    nameEn: "Umerkot",
    nameUr: "عمرکوٹ",
    districtEn: "Umerkot",
    districtUr: "عمرکوٹ",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["umerkot", "عمرکوٹ"]
  },
  {
    id: "sanghar",
    nameEn: "Sanghar",
    nameUr: "سانگھڑ",
    districtEn: "Sanghar",
    districtUr: "سانگھڑ",
    provinceKey: "sindh",
    provinceEn: "Sindh",
    provinceUr: "سندھ",
    aliases: ["sanghar", "سانگھڑ"]
  },
  {
    id: "peshawar",
    nameEn: "Peshawar",
    nameUr: "پشاور",
    districtEn: "Peshawar",
    districtUr: "پشاور",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["peshawar", "پشاور"]
  },
  {
    id: "mardan",
    nameEn: "Mardan",
    nameUr: "مردان",
    districtEn: "Mardan",
    districtUr: "مردان",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["mardan", "مردان"]
  },
  {
    id: "abbottabad",
    nameEn: "Abbottabad",
    nameUr: "ایبٹ آباد",
    districtEn: "Abbottabad",
    districtUr: "ایبٹ آباد",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["abbottabad", "ایبٹ آباد"]
  },
  {
    id: "swat",
    nameEn: "Swat (Mingora)",
    nameUr: "سوات (مینگورہ)",
    districtEn: "Swat",
    districtUr: "سوات",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["swat", "mingora", "سوات", "مینگورہ"]
  },
  {
    id: "swabi",
    nameEn: "Swabi",
    nameUr: "صوابی",
    districtEn: "Swabi",
    districtUr: "صوابی",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["swabi", "صوابی"]
  },
  {
    id: "haripur",
    nameEn: "Haripur",
    nameUr: "ہری پور",
    districtEn: "Haripur",
    districtUr: "ہری پور",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["haripur", "ہری پور"]
  },
  {
    id: "mansehra",
    nameEn: "Mansehra",
    nameUr: "مانسہرہ",
    districtEn: "Mansehra",
    districtUr: "مانسہرہ",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["mansehra", "مانسہرہ"]
  },
  {
    id: "kohat",
    nameEn: "Kohat",
    nameUr: "کوہاٹ",
    districtEn: "Kohat",
    districtUr: "کوہاٹ",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["kohat", "کوہاٹ"]
  },
  {
    id: "bannu",
    nameEn: "Bannu",
    nameUr: "بنوں",
    districtEn: "Bannu",
    districtUr: "بنوں",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["bannu", "بنوں"]
  },
  {
    id: "dera-ismail-khan",
    nameEn: "Dera Ismail Khan",
    nameUr: "ڈیرہ اسماعیل خان",
    districtEn: "Dera Ismail Khan",
    districtUr: "ڈیرہ اسماعیل خان",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["dera ismail khan", "d i khan", "dikhan", "ڈیرہ اسماعیل خان", "ڈی آئی خان"]
  },
  {
    id: "charsadda",
    nameEn: "Charsadda",
    nameUr: "چارسدہ",
    districtEn: "Charsadda",
    districtUr: "چارسدہ",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["charsadda", "چارسدہ"]
  },
  {
    id: "nowshera",
    nameEn: "Nowshera",
    nameUr: "نوشہرہ",
    districtEn: "Nowshera",
    districtUr: "نوشہرہ",
    provinceKey: "kpk",
    provinceEn: "Khyber Pakhtunkhwa",
    provinceUr: "خیبر پختونخوا",
    aliases: ["nowshera", "نوشہرہ"]
  },
  {
    id: "quetta",
    nameEn: "Quetta",
    nameUr: "کوئٹہ",
    districtEn: "Quetta",
    districtUr: "کوئٹہ",
    provinceKey: "balochistan",
    provinceEn: "Balochistan",
    provinceUr: "بلوچستان",
    aliases: ["quetta", "کوئٹہ"]
  },
  {
    id: "gwadar",
    nameEn: "Gwadar",
    nameUr: "گوادر",
    districtEn: "Gwadar",
    districtUr: "گوادر",
    provinceKey: "balochistan",
    provinceEn: "Balochistan",
    provinceUr: "بلوچستان",
    aliases: ["gwadar", "گوادر"]
  },
  {
    id: "turbat",
    nameEn: "Turbat",
    nameUr: "تربت",
    districtEn: "Kech",
    districtUr: "کیچ",
    provinceKey: "balochistan",
    provinceEn: "Balochistan",
    provinceUr: "بلوچستان",
    aliases: ["turbat", "تربت", "kech"]
  },
  {
    id: "khuzdar",
    nameEn: "Khuzdar",
    nameUr: "خضدار",
    districtEn: "Khuzdar",
    districtUr: "خضدار",
    provinceKey: "balochistan",
    provinceEn: "Balochistan",
    provinceUr: "بلوچستان",
    aliases: ["khuzdar", "خضدار"]
  },
  {
    id: "chaman",
    nameEn: "Chaman",
    nameUr: "چمن",
    districtEn: "Chaman",
    districtUr: "چمن",
    provinceKey: "balochistan",
    provinceEn: "Balochistan",
    provinceUr: "بلوچستان",
    aliases: ["chaman", "چمن"]
  },
  {
    id: "sibi",
    nameEn: "Sibi",
    nameUr: "سبی",
    districtEn: "Sibi",
    districtUr: "سبی",
    provinceKey: "balochistan",
    provinceEn: "Balochistan",
    provinceUr: "بلوچستان",
    aliases: ["sibi", "سبی"]
  },
  {
    id: "zhob",
    nameEn: "Zhob",
    nameUr: "ژوب",
    districtEn: "Zhob",
    districtUr: "ژوب",
    provinceKey: "balochistan",
    provinceEn: "Balochistan",
    provinceUr: "بلوچستان",
    aliases: ["zhob", "ژوب"]
  },
  {
    id: "loralai",
    nameEn: "Loralai",
    nameUr: "لورالائی",
    districtEn: "Loralai",
    districtUr: "لورالائی",
    provinceKey: "balochistan",
    provinceEn: "Balochistan",
    provinceUr: "بلوچستان",
    aliases: ["loralai", "لورالائی"]
  },
  {
    id: "uthal",
    nameEn: "Uthal",
    nameUr: "اوٹھل",
    districtEn: "Lasbela",
    districtUr: "لسبیلہ",
    provinceKey: "balochistan",
    provinceEn: "Balochistan",
    provinceUr: "بلوچستان",
    aliases: ["uthal", "اوٹھل", "lasbela"]
  },
  {
    id: "dera-bugti",
    nameEn: "Dera Bugti",
    nameUr: "ڈیرہ بگٹی",
    districtEn: "Dera Bugti",
    districtUr: "ڈیرہ بگٹی",
    provinceKey: "balochistan",
    provinceEn: "Balochistan",
    provinceUr: "بلوچستان",
    aliases: ["dera bugti", "ڈیرہ بگٹی"]
  },
  {
    id: "islamabad",
    nameEn: "Islamabad",
    nameUr: "اسلام آباد",
    districtEn: "Islamabad",
    districtUr: "اسلام آباد",
    provinceKey: "islamabad",
    provinceEn: "Islamabad Capital Territory",
    provinceUr: "اسلام آباد دارالحکومت علاقہ",
    aliases: ["islamabad", "ict", "اسلام آباد"]
  },
  {
    id: "muzaffarabad",
    nameEn: "Muzaffarabad",
    nameUr: "مظفرآباد",
    districtEn: "Muzaffarabad",
    districtUr: "مظفرآباد",
    provinceKey: "azadkashmir",
    provinceEn: "Azad Kashmir",
    provinceUr: "آزاد کشمیر",
    aliases: ["muzaffarabad", "مظفرآباد"]
  },
  {
    id: "mirpur-ajk",
    nameEn: "Mirpur",
    nameUr: "میرپور",
    districtEn: "Mirpur",
    districtUr: "میرپور",
    provinceKey: "azadkashmir",
    provinceEn: "Azad Kashmir",
    provinceUr: "آزاد کشمیر",
    aliases: ["mirpur", "mirpur ajk", "میرپور"]
  },
  {
    id: "kotli",
    nameEn: "Kotli",
    nameUr: "کوٹلی",
    districtEn: "Kotli",
    districtUr: "کوٹلی",
    provinceKey: "azadkashmir",
    provinceEn: "Azad Kashmir",
    provinceUr: "آزاد کشمیر",
    aliases: ["kotli", "کوٹلی"]
  },
  {
    id: "bhimber",
    nameEn: "Bhimber",
    nameUr: "بھمبر",
    districtEn: "Bhimber",
    districtUr: "بھمبر",
    provinceKey: "azadkashmir",
    provinceEn: "Azad Kashmir",
    provinceUr: "آزاد کشمیر",
    aliases: ["bhimber", "بھمبر"]
  },
  {
    id: "gilgit",
    nameEn: "Gilgit",
    nameUr: "گلگت",
    districtEn: "Gilgit",
    districtUr: "گلگت",
    provinceKey: "gb",
    provinceEn: "Gilgit-Baltistan",
    provinceUr: "گلگت بلتستان",
    aliases: ["gilgit", "گلگت"]
  },
  {
    id: "skardu",
    nameEn: "Skardu",
    nameUr: "سکردو",
    districtEn: "Skardu",
    districtUr: "سکردو",
    provinceKey: "gb",
    provinceEn: "Gilgit-Baltistan",
    provinceUr: "گلگت بلتستان",
    aliases: ["skardu", "سکردو"]
  },
  {
    id: "hunza",
    nameEn: "Hunza (Karimabad)",
    nameUr: "ہنزہ (کریمآباد)",
    districtEn: "Hunza",
    districtUr: "ہنزہ",
    provinceKey: "gb",
    provinceEn: "Gilgit-Baltistan",
    provinceUr: "گلگت بلتستان",
    aliases: ["hunza", "karimabad", "ہنزہ", "کریمآباد", "کریما باد"]
  }
];

const provinceAliases = {
  punjab: ["punjab", "پنجاب"],
  sindh: ["sindh", "سندھ"],
  kpk: ["kpk", "kp", "khyber", "خیبر پختونخوا", "پختونخوا"],
  balochistan: ["balochistan", "baloch", "بلوچستان"],
  islamabad: ["islamabad", "ict", "اسلام آباد"],
  azadkashmir: ["azad kashmir", "ajk", "kashmir", "آزاد کشمیر", "کشمیر"],
  gb: ["gilgit", "gilgit-baltistan", "gilgit baltistan", "gb", "گلگت بلتستان", "گلگت"]
};

function findCityProfile(text) {
  if (!text) return null;
  const lower = text.toLowerCase();
  return cityProfiles.find((profile) =>
    profile.aliases.some((alias) => lower.includes(alias) || text.includes(alias))
  );
}

function findProvinceKey(text) {
  if (!text) return null;
  const lower = text.toLowerCase();
  for (const [key, aliases] of Object.entries(provinceAliases)) {
    if (aliases.some((alias) => lower.includes(alias) || text.includes(alias))) {
      return key;
    }
  }
  return null;
}

function detectLocation(text) {
  const cityProfile = findCityProfile(text);
  const provinceKey = cityProfile?.provinceKey || findProvinceKey(text);
  if (!cityProfile && !provinceKey) return null;
  return { cityProfile, provinceKey };
}

function formatCityProfile(city) {
  return `**City Profile / شہر کی معلومات:**\n• City: ${city.nameEn} (${city.nameUr})\n• District: ${city.districtEn} (${city.districtUr})\n• Province/Region: ${city.provinceEn} (${city.provinceUr})`;
}

function getImpactGuidance(topicKey) {
  switch (topicKey) {
    case "earthquake":
      return "**Impact priority (high → low):** Drop/Cover/Hold On → Move to open area → Check injuries → Turn off gas/electricity.";
    case "flood":
      return "**Impact priority (high → low):** Move to higher ground → Avoid floodwater → Turn off electricity → Call rescue if trapped.";
    case "health":
      return "**Impact priority (high → low):** Seek urgent care for danger signs → Hydration/ORS → Rest/monitor symptoms.";
    case "fire":
      return "**Impact priority (high → low):** Evacuate safely → Call fire/rescue → Close doors to slow spread → Use extinguisher only if small.";
    case "gas":
      return "**Impact priority (high → low):** Turn off gas → Ventilate → Evacuate → Call fire/rescue from outside.";
    case "accident":
      return "**Impact priority (high → low):** Call rescue for injuries → Stop bleeding → Secure scene → Document details.";
    default:
      return "**Impact priority (high → low):** Get to safety → Call emergency services → Provide basic first aid if trained.";
  }
}

function addLifeSavingNote(text, topicKey) {
  const impact = getImpactGuidance(topicKey);
  return `${text}\n\n${impact}\n\n**Note:** I can’t estimate numeric lives saved.`;
}

const responses = [
  {
    keywords: ["earthquake", "زلزل", "tremor", "zalzala"],
    topic: "earthquake",
    questions: [
      {
        question: "Is the earthquake happening RIGHT NOW, or are you asking for preparedness?",
        collectInfo: ["timing"]
      },
      {
        question: "Where are you located (city/province)?",
        collectInfo: ["location"]
      },
      {
        question: "Are you currently safe? (yes/no)",
        collectInfo: ["safety"]
      }
    ],
    scenarios: {
      happening_now: {
        safe: "**IMMEDIATE ACTION - EARTHQUAKE IN PROGRESS:**\n\n1. DROP to hands and knees\n2. COVER head under sturdy table\n3. HOLD ON until shaking stops\n4. Stay away from windows\n\nAfter shaking stops:\n- Move to open area outside\n- Check for injuries\n- Watch for aftershocks\n\n🚨 NEED HELP? Reply with your city for emergency numbers.",
        unsafe: "**CRITICAL - GET TO SAFETY:**\n\n1. If outdoors: Move away from buildings, trees, power lines\n2. If in vehicle: Stop safely, stay inside\n3. If trapped: Cover mouth, tap on pipes/walls\n\n📞 EMERGENCY: Call 1122 immediately\n\nReply with your location for specific help."
      },
      preparedness: "**EARTHQUAKE PREPAREDNESS:**\n\nBased on your location, I'll provide specific guidance.\n\nWhat concerns you most?\n1. Home safety measures\n2. Emergency kit preparation\n3. Family evacuation plan\n4. What to do during earthquake"
    }
  },
  {
    keywords: ["flood", "monsoon", "barish", "flash", "baarish", "seil"],
    topic: "flood",
    questions: [
      {
        question: "Is flooding happening NOW or are you preparing?",
        collectInfo: ["timing"]
      },
      {
        question: "What's your location (city/area)?",
        collectInfo: ["location"]
      },
      {
        question: "Is water entering your home? (yes/no)",
        collectInfo: ["water_level"]
      },
      {
        question: "Can you evacuate safely? (yes/no)",
        collectInfo: ["evacuation"]
      }
    ],
    scenarios: {
      active_flood: {
        can_evacuate: "**EVACUATE NOW:**\n\n1. Move to HIGHER GROUND immediately\n2. Turn off main electricity switch\n3. Take emergency bag:\n   - CNIC & documents (waterproof bag)\n   - Medicines\n   - Water & food\n   - Phone charger\n\n⚠️ Do NOT walk/drive through water\n\n📞 Reply with your city for rescue contacts.",
        cannot_evacuate: "**STAY SAFE - CANNOT EVACUATE:**\n\n1. Go to highest floor/roof\n2. Signal for help (wave cloth, flashlight)\n3. Call Rescue 1122\n4. Stay away from water\n\nReply with your exact location (landmarks) for rescue coordination."
      },
      preparing: "**FLOOD PREPAREDNESS:**\n\nWhat's your main concern?\n1. Securing home before monsoon\n2. Emergency supplies\n3. Evacuation planning\n4. What to do when flood warning issued"
    }
  },
  {
    keywords: ["health", "fever", "flu", "covid", "dengue", "malaria", "bimari"],
    topic: "health",
    questions: [
      {
        question: "What symptoms are present? (fever, headache, vomiting, rash, etc.)",
        collectInfo: ["symptoms"]
      },
      {
        question: "When did the symptoms start?",
        collectInfo: ["duration"]
      },
      {
        question: "How high is the fever (if any)?",
        collectInfo: ["fever_level"]
      },
      {
        question: "Patient age group? (child, adult, elderly)",
        collectInfo: ["age"]
      },
      {
        question: "Your location (city) for hospital contacts?",
        collectInfo: ["location"]
      }
    ],
    scenarios: {
      dengue_suspected: "**DENGUE FEVER - ACTION NEEDED:**\n\nHigh fever + severe headache + body pain suggests dengue.\n\n⚠️ **WARNING SIGNS (Go to hospital NOW):**\n- Severe abdominal pain\n- Persistent vomiting\n- Bleeding (nose/gums)\n- Difficulty breathing\n\n**Home care (mild cases):**\n1. Complete rest\n2. Drink plenty of fluids\n3. Paracetamol only (NO aspirin/brufen)\n4. Monitor symptoms\n\nNeed hospital contacts? Tell me your city.",
      food_poisoning: "**FOOD POISONING/GASTRO:**\n\n**Immediate treatment:**\n1. ORS solution (1 packet per liter water)\n2. Small sips every 10 minutes\n3. No solid food for 6 hours\n4. Rest\n\n**See doctor if:**\n- Blood in stool\n- High fever >101°F\n- Severe dehydration\n- Lasts 3+ days\n\nWhere are you located for medical facility contacts?"
    }
  },
  {
    keywords: ["fire", "burn", "smoke", "aag"],
    topic: "fire",
    questions: [
      {
        question: "Is the fire happening RIGHT NOW?",
        collectInfo: ["timing"]
      },
      {
        question: "How big is the fire? (small/large/spreading)",
        collectInfo: ["size"]
      },
      {
        question: "Where are you? (inside building/outside/trapped)",
        collectInfo: ["your_position"]
      },
      {
        question: "Your location (city) for emergency services?",
        collectInfo: ["location"]
      }
    ],
    scenarios: {
      active_small: "**SMALL FIRE:**\n\nIf fire is small (trash can size):\n1. Use fire extinguisher (aim at base)\n2. OR use water (NOT for electrical/oil fires)\n3. Keep exit behind you\n\nIf spreads: EVACUATE immediately\n\n🔥 Fire Brigade: 16 | Rescue: 1122",
      active_large: "**EVACUATE NOW:**\n\n1. Alert everyone - shout \"FIRE!\"\n2. Close doors behind you\n3. Crawl low (air near floor)\n4. Use STAIRS (never elevator)\n5. Once out, STAY OUT\n\n📞 CALL: Fire 16, Rescue 1122\n\nTell me your exact location (address/landmarks) for emergency dispatch.",
      trapped: "**TRAPPED IN FIRE:**\n\n1. Close door between you and fire\n2. Seal cracks with wet cloth\n3. Go to window - signal for help\n4. Call 1122 NOW\n5. Stay low\n\nWhat's your exact location? (Building name/address)"
    }
  },
  {
    keywords: ["gas", "leak", "cylinder", "lpg", "sui gas"],
    topic: "gas",
    questions: [
      {
        question: "Can you smell gas RIGHT NOW? (yes/no)",
        collectInfo: ["active"]
      },
      {
        question: "What type? (LPG cylinder / Sui gas pipe)",
        collectInfo: ["gas_type"]
      },
      {
        question: "Where is the leak? (cylinder valve / pipe / stove)",
        collectInfo: ["leak_source"]
      },
      {
        question: "Are you inside or have you evacuated?",
        collectInfo: ["evacuated"]
      },
      {
        question: "Your city (for emergency contacts)?",
        collectInfo: ["location"]
      }
    ],
    scenarios: {
      active_leak: "**GAS LEAK - IMMEDIATE ACTION:**\n\n⚠️ DO NOT:\n- Light matches\n- Use phone INSIDE\n- Switch lights on/off\n\n✅ DO NOW:\n1. Turn off gas (cylinder valve clockwise)\n2. Open all windows\n3. EVACUATE everyone\n4. Call from OUTSIDE: Fire 16, Rescue 1122\n\nIf leak is at cylinder valve and won't stop: Move cylinder outside if safe.\n\nWhat's your location for emergency services?",
      prevention: "**GAS SAFETY TIPS:**\n\nWhat do you need help with?\n1. How to check for leaks (soap test)\n2. Cylinder safety rules\n3. When to replace gas equipment\n4. Emergency contacts for your area"
    }
  },
  {
    keywords: ["accident", "crash", "road", "traffic", "car", "bike", "hadsa"],
    topic: "accident",
    questions: [
      {
        question: "Did the accident just happen?",
        collectInfo: ["timing"]
      },
      {
        question: "Are there injuries? (yes/no)",
        collectInfo: ["injuries"]
      },
      {
        question: "How many people/vehicles involved?",
        collectInfo: ["count"]
      },
      {
        question: "Your location (road/city/landmarks)?",
        collectInfo: ["location"]
      },
      {
        question: "Is the road blocked? (yes/no)",
        collectInfo: ["blocked"]
      }
    ],
    scenarios: {
      with_injuries: "**INJURIES - CALL RESCUE NOW:**\n\n📞 Rescue: 1122 (Give exact location)\n\n**While waiting:**\n1. Turn on hazard lights\n2. Place warning triangle if safe\n3. Don't move injured unless fire risk\n4. Stop bleeding with clean cloth\n5. Keep victim warm\n\n⚠️ Do NOT move if spine injury suspected\n\nWhat's your exact location (road name + landmarks)?",
      no_injuries: "**NO INJURIES - MINOR ACCIDENT:**\n\n1. Move vehicles to roadside\n2. Exchange info:\n   - Names, phone, CNIC\n   - Vehicle registration\n3. Take photos of damage\n4. Call insurance company\n\nNeed police report for insurance?\n- Police: 15\n\nWhich city are you in?"
    }
  }
];

const generalGuides = [
  {
    keywords: ["earthquake", "زلزل", "tremor", "zalzala"],
    reply: `**EARTHQUAKE SAFETY GUIDE (PAKISTAN)**

**DURING THE EARTHQUAKE:**
1. DROP to hands and knees immediately
2. COVER your head and neck under a sturdy table or desk
3. HOLD ON until shaking stops
4. Stay AWAY from windows, mirrors, and heavy furniture
5. If outdoors, move to an open area away from buildings, trees, and power lines
6. If driving, stop safely, stay inside vehicle until shaking stops

**AFTER THE EARTHQUAKE:**
1. Check yourself and others for injuries - provide first aid if trained
2. Evacuate the building carefully using stairs (NEVER use elevators)
3. Watch for aftershocks - they can occur hours or days later
4. Check for gas leaks - if you smell gas, turn off the main valve and evacuate
5. Turn off electricity if wiring is damaged
6. Keep battery-powered radio for updates
7. If trapped: cover your mouth, tap on pipes/walls, use whistle if available

**WHAT TO PREPARE:**
- Emergency kit with water (3 days supply), food, flashlight, first aid
- Important documents in waterproof container
- Family communication plan with meeting point
- Keep shoes near bed in case of nighttime earthquake

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["flood", "monsoon", "barish", "flash", "baarish", "seil"],
    reply: `**FLOOD SAFETY GUIDE (PAKISTAN)**

**IMMEDIATE ACTION:**
1. Move to HIGHER GROUND immediately - do not wait for official orders
2. Avoid walking or driving through floodwater (6 inches can knock you down, 2 feet can sweep a vehicle)
3. Turn off electricity at the main breaker before evacuating
4. Disconnect appliances to prevent electrical hazards

**EVACUATION PREPARATION:**
1. Pack emergency bag with:
   - Important documents (CNIC, property papers) in waterproof bag
   - Medicines and first aid kit
   - Bottled water and non-perishable food (3 days)
   - Flashlight, batteries, mobile charger
   - Cash and valuables
   - Change of clothes

**DURING FLOOD:**
1. Listen to local radio or TV for evacuation routes
2. Avoid contact with floodwater (may contain sewage, chemicals, debris)
3. Stay away from damaged power lines
4. Do not enter flooded buildings - risk of collapse
5. If in vehicle and water rises, abandon it and move to higher ground

**AFTER FLOOD:**
1. Return only when authorities say it's safe
2. Document damage with photos for insurance
3. Discard contaminated food and water
4. Clean and disinfect everything touched by floodwater
5. Watch for snakes and insects

**MONSOON PREPAREDNESS (June-September):**
- Clear roof drains and gutters
- Seal cracks in walls
- Store drinking water in clean containers
- Know your nearest evacuation shelter

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["heat", "heatwave", "garmi", "sunstroke", "lu"],
    reply: `**HEATWAVE SAFETY GUIDE (PAKISTAN)**

**HIGH RISK PERIOD:** 11:00 AM to 4:00 PM (peak sun hours)

**IMMEDIATE SYMPTOMS TO WATCH:**
- Dizziness, confusion, rapid heartbeat
- Severe headache, nausea, vomiting
- Hot dry skin OR heavy sweating
- Muscle cramps, weakness
- Unconsciousness

**IF SOMEONE HAS HEATSTROKE (EMERGENCY):**
1. Call emergency services immediately
2. Move person to shade or air-conditioned room
3. Remove excess clothing
4. Cool the body: wet cloths, fan, ice packs on neck/armpits/groin
5. Give cool water to drink if conscious (small sips)

**PREVENTION STEPS:**
1. **Hydration:** Drink 8-10 glasses of water daily (even if not thirsty)
2. **Avoid peak sun:** Stay indoors 11 AM - 4 PM
3. **Clothing:** Wear light-colored, loose cotton clothes
4. **Head protection:** Use cap, dupatta, or umbrella when outside
5. **ORS:** Keep oral rehydration solution at home
6. **Avoid:** Tea, coffee, cold drinks (cause dehydration)

**FOR OUTDOOR WORKERS:**
- Take breaks every 30 minutes in shade
- Wet cloth on head/neck
- Employer should provide water and rest area

**CHECK ON VULNERABLE:**
- Elderly neighbors
- Children under 5
- Pregnant women
- People with chronic illness

**COOLING TIPS WITHOUT AC:**
- Keep windows closed during day, open at night
- Use damp curtains
- Sleep on floor (cooler)
- Cold water foot bath

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["storm", "cyclone", "wind", "andhi", "toofan"],
    reply: `**STORM & CYCLONE SAFETY GUIDE (PAKISTAN)**

**BEFORE THE STORM:**
1. Listen to Pakistan Meteorological Department (PMD) alerts
2. Secure or bring inside: loose items, outdoor furniture, potted plants
3. Close and latch all windows and doors
4. Fill containers with clean drinking water
5. Charge all mobile phones and power banks
6. Keep emergency kit ready (flashlight, medicines, food, documents)

**DURING THE STORM:**
1. Stay INDOORS - do not go outside to check conditions
2. Keep away from windows and glass doors
3. Close all interior doors
4. If windows break, shelter in interior room or hallway
5. Unplug electrical appliances
6. Keep battery radio for weather updates

**COASTAL AREAS (Karachi, Gwadar, coastal Balochistan):**
- Evacuate if authorities issue warning
- Move inland to higher ground
- Storm surge (ocean water pushed inland) is deadly - EVACUATE immediately
- Do not return until authorities say safe

**AFTER THE STORM:**
1. Wait for official "all clear" before going outside
2. AVOID downed power lines (assume they are live) - stay at least 10 meters away
3. Report power lines to authorities
4. Check for gas leaks
5. Use flashlight, not candles (fire risk)
6. Document damage for insurance

**WIND SAFETY:**
- Strong winds can lift metal sheets, break tree branches
- Stay away from trees and billboards
- If driving, pull over safely and wait

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["landslide", "slide", "mountain", "mudslide"],
    reply: `**LANDSLIDE SAFETY GUIDE (PAKISTAN - Northern Areas, KPK, AJK)**

**WARNING SIGNS:**
1. Cracks appearing in ground, roads, or walls
2. Soil moving away from foundations
3. Tilting trees, poles, or walls
4. New springs or seeps in slopes
5. Doors or windows sticking
6. Sudden decrease in stream water (may mean blockage upstream)
7. Sudden increase in stream water (may mean slide upstream)

**IF LANDSLIDE IS IMMINENT:**
1. EVACUATE IMMEDIATELY - do not wait
2. Alert neighbors by shouting/knocking
3. Move PERPENDICULAR to the slide direction, not downhill
4. Go to higher, stable ground
5. Do not cross areas where slide occurred (may slide again)

**DURING HEAVY RAIN (High Risk Time):**
1. Stay alert and awake if in mountain/hilly area
2. Listen for rumbling sounds (may indicate moving debris)
3. Have grab-bag ready near exit
4. Know evacuation route before emergency
5. Do not shelter in valleys or near steep slopes

**AFTER LANDSLIDE:**
1. Stay away from slide area (can slide again)
2. Watch for flooding (slides can block rivers)
3. Report damaged utilities
4. Check for trapped people but ensure your safety first

**HIGH RISK AREAS IN PAKISTAN:**
- Murree, Muzaffarabad, Abbottabad (monsoon season)
- Northern Areas (Gilgit-Baltistan)
- Neelum Valley
- Chitral, Dir, Swat

**PREPAREDNESS:**
- Plant ground cover on slopes
- Build retaining walls
- Improve drainage around home
- Know location of nearest evacuation shelter

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["drought", "water shortage", "pani ki kami", "qahtsaali"],
    reply: `**DROUGHT & WATER SHORTAGE GUIDE (PAKISTAN)**

**WATER CONSERVATION (Every Drop Counts):**

**HOUSEHOLD USE:**
1. Fix all leaking taps immediately (1 drip = 15 liters/day wasted)
2. Use bucket instead of running tap for washing
3. Reuse water: vegetable wash water for plants, AC water for cleaning
4. Shorter showers (5 minutes max)
5. Turn off tap while brushing teeth/soaping hands

**DRINKING WATER SAFETY:**
1. Store water in clean, covered containers
2. Boil water if quality is doubtful (1 minute rolling boil)
3. Use water purification tablets if available
4. First priority: drinking, cooking, hygiene

**DURING WATER RATIONING:**
1. Follow local tanker schedule
2. Store water for 2-3 days supply
3. Prioritize: drinking > cooking > washing > cleaning
4. Use disposable plates to save washing water (if affordable)

**HEALTH RISKS:**
- Dehydration: drink water even if not thirsty
- Waterborne diseases: ensure water is safe before drinking
- Hygiene: wash hands before eating (use minimal water with soap)

**AGRICULTURE (For Farmers):**
1. Switch to drought-resistant crops
2. Drip irrigation instead of flood irrigation
3. Mulching to retain soil moisture
4. Plant early morning or evening to reduce water loss

**COMMUNITY ACTIONS:**
1. Form water committees for fair distribution
2. Report water theft to authorities
3. Maintain communal water sources
4. Support rainwater harvesting projects

**GET HELP:**
- WASA offices for municipal water
- PCRWR (Pakistan Council for Research in Water Resources): 051-9205167

**NEED LOCATION-SPECIFIC ADVICE? Tell me your city/province for local water authority contacts.**`,
    askLocation: true
  },
  {
    keywords: ["power", "load", "electric", "bijli", "voltage", "short", "loadshedding"],
    reply: `**ELECTRICAL SAFETY & POWER OUTAGE GUIDE (PAKISTAN)**

**LOAD SHEDDING PREPAREDNESS:**
1. Keep flashlights/torches charged (avoid candles - fire risk with children)
2. Power bank for mobile phones fully charged
3. Fill water containers before scheduled outage
4. UPS for essential devices (router, medical equipment)
5. Keep emergency phone numbers written down

**POWER OUTAGE SAFETY:**
1. **Unplug all sensitive devices** (TV, computer, AC) to protect from voltage surge when power returns
2. Turn off main switches before leaving house
3. Keep one light switch ON to know when power returns
4. Avoid opening fridge/freezer (keeps cold for 4 hours if closed)

**ELECTRICAL SHORT CIRCUIT / SPARKS:**
1. **Turn off main supply IMMEDIATELY**
2. Evacuate if you smell burning
3. Call qualified electrician (do not attempt DIY repair)
4. Keep fire extinguisher accessible
5. Never touch electrical panel with wet hands

**GENERATOR SAFETY:**
1. **Use OUTDOORS only** (carbon monoxide poisoning risk indoors)
2. Keep 3 meters away from windows/doors
3. Never refuel while running
4. Use heavy-duty extension cords

**VOLTAGE FLUCTUATION PROTECTION:**
1. Install voltage stabilizer for AC, fridge, TV
2. Unplug during storms
3. Report repeated fluctuations to WAPDA/LESCO/K-Electric

**EMERGENCY ELECTRICAL SITUATIONS:**

**Downed Power Line:**
- Stay at least 10 meters away
- Assume ALL downed lines are live
- Call electricity department immediately
- Warn others, prevent access

**Electric Shock:**
1. Do NOT touch the person
2. Turn off power at main switch
3. If can't turn off, use dry wooden stick to separate person from source
4. Call emergency services
5. Start CPR if trained and person not breathing

**REPORT POWER ISSUES:**
- LESCO (Lahore): 118
- K-Electric (Karachi): 118
- IESCO (Islamabad): 118
- PESCO (Peshawar): 118
- FESCO (Faisalabad): 118

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["water", "drink", "safe", "contamination", "pani"],
    reply: `**WATER SAFETY & CONTAMINATION GUIDE (PAKISTAN)**

**SIGNS OF UNSAFE WATER:**
- Unusual smell, color, or taste
- Visible dirt, particles, or cloudiness
- After flooding or sewage leak
- Dead animals near water source

**WATER PURIFICATION METHODS:**

**1. BOILING (Most Effective):**
- Bring water to rolling boil for 1-2 minutes
- Let cool naturally, store in clean covered container
- Good for: all bacteria, viruses, parasites

**2. CHLORINE TABLETS:**
- Follow package instructions (usually 1 tablet per liter)
- Wait 30 minutes before drinking
- Available at pharmacies

**3. WATER FILTERS:**
- Use certified filters (check for Pakistan Standards & Quality Control Authority approval)
- Change filters as per instructions
- Clean regularly

**STORAGE:**
1. Use clean containers with tight lids
2. Clean container with soap weekly
3. Use clean cup to take water (don't dip)
4. Keep covered to prevent mosquitoes

**IF YOU DRANK CONTAMINATED WATER:**

**Symptoms to Watch:**
- Diarrhea, vomiting, stomach cramps
- Fever, weakness
- Symptoms appear within hours to 3 days

**Treatment:**
1. **ORS (Oral Rehydration Solution):** Mix 1 packet in 1 liter clean water, drink frequently
2. Home ORS: 6 teaspoons sugar + 1/2 teaspoon salt in 1 liter clean water
3. Avoid solid food until vomiting stops
4. Do NOT take anti-diarrhea medicine without doctor advice

**SEEK MEDICAL CARE IF:**
- Blood in stool or vomit
- High fever (>101°F / 38.3°C)
- Severe dehydration (very dark urine, no urination for 8+ hours)
- Symptoms last more than 3 days
- Children under 2 or elderly affected

**PREVENTION:**
- Wash hands with soap before eating/cooking
- Keep water sources away from toilets/animals
- Cover food to protect from flies
- Cook food thoroughly

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["health", "fever", "flu", "covid", "dengue", "malaria", "bimari"],
    reply: `**HEALTH EMERGENCY GUIDE (PAKISTAN)**

**DENGUE FEVER (HIGH RISK: August-November):**

**Symptoms:**
- High fever (104°F / 40°C), severe headache
- Pain behind eyes, joint/muscle pain
- Rash, nausea, vomiting
- Mild bleeding (nose, gums)

**CRITICAL WARNING SIGNS (GO TO HOSPITAL):**
- Severe abdominal pain
- Persistent vomiting (can't keep fluids down)
- Bleeding from nose/gums
- Blood in vomit or stool
- Difficulty breathing
- Cold, clammy skin

**Home Care (Mild Cases):**
1. Complete rest
2. Drink plenty of fluids (water, juices, coconut water)
3. Paracetamol for fever (500mg every 6 hours)
4. **AVOID:** Aspirin, Brufen, Disprin (can cause bleeding)
5. Monitor: Check temperature 4x daily, watch for warning signs

**Prevention:**
- Use mosquito nets at night
- Remove standing water (flower pots, old tires, containers)
- Use mosquito repellent
- Wear long sleeves at dawn/dusk

**MALARIA:**

**Symptoms:** Fever with chills, sweating, headache, body ache

**Action:** Get blood test immediately (available at most labs), start treatment if positive

**COVID-19 / FLU:**

**When to Seek Medical Care:**
- Difficulty breathing
- Chest pain or pressure
- Confusion or inability to wake
- Bluish lips or face
- High fever lasting 3+ days

**Home Care (Mild Cases):**
1. Isolate from others
2. Rest and hydrate
3. Paracetamol for fever
4. Monitor oxygen (if oximeter available, seek care if <94%)

**FOOD POISONING / GASTRO:**

**Symptoms:** Diarrhea, vomiting, stomach cramps, fever

**Home Treatment:**
1. ORS solution (1 packet per liter)
2. Avoid solid food for 6-12 hours
3. Gradually reintroduce bland foods (rice, banana, bread)

**See Doctor If:**
- Blood in stool
- High fever (>101°F)
- Severe dehydration
- Symptoms persist 3+ days

**GENERAL EMERGENCY SIGNS:**
- Unconsciousness
- Seizures
- Severe bleeding
- Chest pain
- Sudden weakness on one side
- Difficulty breathing

**NEED HELP? I can provide emergency numbers and hospitals for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["food", "poison", "stomach", "diarrhea", "vomit", "khana", "pet"],
    reply: `**FOOD POISONING & STOMACH PROBLEMS GUIDE (PAKISTAN)**

**COMMON CAUSES:**
- Contaminated water or food
- Undercooked meat/chicken
- Street food prepared unhygienically
- Food left out in heat
- Unwashed fruits/vegetables

**SYMPTOMS:**
- Nausea, vomiting
- Diarrhea (watery or loose stools)
- Stomach cramps/pain
- Fever
- Weakness
- Symptoms appear 1-48 hours after eating

**IMMEDIATE HOME TREATMENT:**

**1. STOP EATING suspicious food immediately**

**2. HYDRATION (Most Important):**
- **ORS (Oral Rehydration Solution):** Buy from pharmacy or make at home
  - **Home ORS Recipe:** 1 liter clean water + 6 teaspoons sugar + 1/2 teaspoon salt
  - Drink small sips every 5-10 minutes
  - Adults: 1 glass after each loose stool
  - Children: 1/2 glass after each loose stool

**3. REST:** Body needs energy to fight infection

**4. DIET:**
- **First 6-12 hours:** Only liquids (ORS, water, clear broth)
- **After vomiting stops:** BRAT diet (Banana, Rice, Apple sauce, Toast)
- **Avoid:** Dairy, fried food, spicy food, caffeine

**5. MEDICINE:**
- **Paracetamol:** For fever/pain (500mg every 6 hours)
- **DO NOT take anti-diarrhea medicine** without doctor (can trap infection inside)

**GO TO HOSPITAL/DOCTOR IF:**

**DANGER SIGNS:**
- Blood or mucus in stool
- Black or tarry stool
- Blood in vomit
- High fever (>101°F / 38.3°C)
- Severe dehydration signs:
  - Very dark urine or no urination for 8+ hours
  - Extreme thirst
  - Dry mouth and tongue
  - Dizziness when standing
  - Sunken eyes
- Severe abdominal pain
- Symptoms lasting more than 3 days
- Unable to keep any liquids down for 12+ hours

**SPECIAL CARE FOR:**
- **Children under 5:** See doctor if diarrhea continues 24 hours
- **Elderly:** Higher dehydration risk, monitor closely
- **Pregnant women:** Consult doctor early

**PREVENTION:**

**Food Safety:**
1. Wash hands with soap before eating/cooking (20 seconds)
2. Wash fruits/vegetables thoroughly
3. Cook meat/chicken completely (no pink inside)
4. Refrigerate leftovers within 2 hours
5. Avoid street food if unsure of hygiene
6. Drink only boiled/filtered water
7. Check expiry dates

**Kitchen Hygiene:**
- Clean cutting boards and knives after raw meat
- Keep cooked and raw food separate
- Cover food to protect from flies
- Clean surfaces with soap regularly

**NEED HELP? I can provide emergency numbers and hospitals for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["gas", "leak", "cylinder", "lpg", "sui gas"],
    reply: `**GAS LEAK SAFETY GUIDE (PAKISTAN)**

**SIGNS OF GAS LEAK:**
- Strong smell (like rotten eggs - added to gas for detection)
- Hissing sound near cylinder, pipe, or stove
- Dead plants near gas line
- Soap bubble test shows bubbles

**IMMEDIATE ACTION (DO THIS IN ORDER):**

**1. DO NOT:**
- ❌ Light matches or lighters
- ❌ Turn on/off any electrical switches (can create spark)
- ❌ Use mobile phone inside (move outside first)
- ❌ Turn on fans or appliances
- ❌ Ring doorbells

**2. TURN OFF GAS:**
- **LPG Cylinder:** Turn knob clockwise to close
- **Sui Gas:** Turn main valve at meter (clockwise)
- If leak is at cylinder valve and you can't stop it, move cylinder outside

**3. EVACUATE:**
- Get everyone out immediately
- Leave doors/windows open while exiting
- Alert neighbors

**4. CALL FOR HELP (from outside):**
- Fire Brigade: 16
- Rescue: 1122
- Gas company emergency line

**IF SOMEONE IS UNCONSCIOUS:**
- Move them to fresh air immediately
- Call emergency services
- Give CPR if trained and person is not breathing
- Do not move back into house until declared safe

**GAS CYLINDER SAFETY (LPG):**

**Proper Use:**
1. Keep cylinder upright, in ventilated area
2. Keep away from heat sources
3. Check rubber tube regularly for cracks (replace yearly)
4. Close cylinder valve when not in use
5. Never keep cylinder near bedroom
6. Use licensed, branded cylinders only

**Check for Leaks:**
- Mix soap and water, apply to connections
- If bubbles form = LEAK (get repaired before use)
- Never use open flame to check leak

**SUI GAS (Piped Natural Gas) SAFETY:**

**Regular Maintenance:**
1. Get gas appliances serviced annually
2. Check pilot lights (should be blue, not yellow)
3. Ensure proper ventilation in kitchen
4. Install gas leak detector if possible
5. Never use gas stove for heating room

**OLD/DAMAGED EQUIPMENT:**
- Replace corroded pipes immediately
- Don't use damaged hoses
- Report meter damage to SSGC/SNGPL

**CARBON MONOXIDE RISK:**
- Invisible, odorless gas from incomplete burning
- Symptoms: Headache, dizziness, nausea, confusion
- Causes: Blocked flue, poor ventilation, faulty appliance
- Prevention: Ensure ventilation, regular service

**EMERGENCY CONTACTS:**
- **SSGC (Sindh, Balochistan):** 1199
- **SNGPL (Punjab, KPK):** 1199
- **Fire Brigade:** 16
- **Rescue:** 1122

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["fire", "burn", "smoke", "aag"],
    reply: `**FIRE EMERGENCY GUIDE (PAKISTAN)**

**IMMEDIATE ACTION:**

**IF FIRE IS SMALL (size of trash can or less):**
1. Use fire extinguisher (P.A.S.S. method: Pull pin, Aim at base, Squeeze handle, Sweep side to side)
2. Use water (NOT for electrical or oil fires)
3. Use blanket to smother small fires

**IF FIRE IS LARGE OR SPREADING:**
1. **EVACUATE IMMEDIATELY** - Do not waste time collecting belongings
2. **Alert others** - Shout "Fire! Fire!" and knock on doors
3. **Close doors behind you** (slows fire spread)
4. **Feel doors before opening** - If hot, find another exit
5. **Crawl low under smoke** (breathable air is near floor)
6. **Use stairs, NEVER elevator**
7. **Once out, STAY OUT** - Never go back inside

**CALL FOR HELP:**
- **Fire Brigade: 16**
- **Rescue: 1122**
- Give exact address and landmarks

**IF TRAPPED:**
1. Close door between you and fire
2. Seal cracks with wet cloth
3. Go to window, signal for help
4. If phone available, call for help
5. Stay low to avoid smoke

**IF CLOTHES CATCH FIRE:**
1. **STOP** - Do not run (oxygen feeds fire)
2. **DROP** - Lie down immediately
3. **ROLL** - Roll back and forth to smother flames
4. Cool burn with water, seek medical help

**BURN TREATMENT:**

**Minor Burns (1st Degree - red skin):**
1. Cool under running water for 10-20 minutes
2. Cover with clean, dry cloth
3. Take paracetamol for pain
4. Do NOT apply ice, butter, or oil

**Serious Burns (2nd/3rd Degree - blisters, white/black skin):**
1. Call emergency services
2. Cover with clean cloth
3. Do not remove stuck clothing
4. Do not apply anything
5. Seek medical care immediately

**FIRE PREVENTION:**

**Kitchen:**
- Never leave cooking unattended
- Keep flammable items away from stove
- Turn pot handles inward
- Keep fire extinguisher accessible

**Electrical:**
- Don't overload outlets
- Replace frayed wires immediately
- Turn off appliances when not in use
- No extension cords under carpets

**General:**
- Install smoke detectors (test monthly)
- Keep matches/lighters away from children
- Plan escape route (2 ways out of each room)
- Practice fire drill with family
- Know where fire extinguisher is

**FIRE IN DIFFERENT SITUATIONS:**

**Electrical Fire:**
- Turn off electricity at main switch
- Do NOT use water
- Use Class C fire extinguisher or sand

**Oil/Kitchen Fire:**
- Turn off stove
- Cover pan with lid (smothers fire)
- Do NOT use water (oil fire spreads with water)

**Gas Cylinder Fire:**
- If safe to reach, close cylinder valve
- Otherwise, evacuate and call fire brigade

**SMOKE INHALATION:**
- Get to fresh air immediately
- Seek medical care if:
  - Difficulty breathing
  - Persistent cough
  - Confusion
  - Loss of consciousness

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["traffic", "accident", "crash", "road", "car", "bike", "hadsa"],
    reply: `**ROAD ACCIDENT GUIDE (PAKISTAN)**

**AT THE SCENE (First Responder):**

**1. ENSURE SAFETY FIRST:**
- Turn on hazard lights
- Park safely away from traffic
- Place warning triangle 50 meters before accident (if available)
- Turn off vehicle engines
- Do NOT smoke (fuel leak risk)

**2. CALL FOR HELP:**
- **Rescue: 1122** (fastest response)
- **Police: 15**
- **Edhi Ambulance: 115**
- Give exact location with landmarks

**3. PROVIDE INFORMATION:**
- Location: Highway/road name, nearest landmark, kilometer marker
- Number of vehicles and people injured
- Visible injuries
- Any fire or fuel leak

**HELPING INJURED:**

**DO:**
- Reassure victim, tell them help is coming
- Stop bleeding with clean cloth (apply firm pressure)
- Cover with blanket if available (prevent shock)
- If conscious, keep them talking

**DO NOT:**
- **Move victim with suspected spine/neck injury** (unless immediate danger like fire)
- Remove helmet from motorcyclist
- Give food or water to unconscious person
- Pull out embedded objects

**IF PERSON IS UNCONSCIOUS:**
1. Check breathing
2. If not breathing and you're CPR trained, begin CPR
3. Recovery position if breathing (on side, head tilted back)

**SERIOUS INJURIES:**
- Heavy bleeding
- Broken bones (visible or suspected)
- Head injury with unconsciousness
- Chest or abdominal injuries
- Spinal injury (back pain, inability to move limbs)

**IF YOU ARE IN ACCIDENT:**

**Minor Accident (No Injury):**
1. Pull vehicles to roadside
2. Exchange information: name, phone, CNIC, vehicle registration
3. Take photos of damage
4. Call insurance company
5. File police report if needed for insurance

**Injury Accident:**
1. Do not admit fault
2. Call police (required for insurance)
3. Call your insurance company
4. Get medical examination (injuries may not be immediately apparent)
5. Collect witness information

**HIT AND RUN:**
- Note vehicle: color, make, registration number (even partial)
- Report to police immediately
- File FIR (First Information Report)

**MOTORCYCLIST SAFETY:**
- **Always wear helmet** (reduces death risk by 40%)
- No helmet = no compensation in accident
- Avoid riding in rain or poor visibility
- Use reflective clothing at night

**PREVENTION:**

**Driver Safety:**
- Wear seatbelt always (front AND back seat)
- Don't use mobile while driving
- Respect speed limits
- Don't overtake on curves or hills
- Check vehicle before long journey (brakes, tires, lights)

**Pedestrian Safety:**
- Cross at designated points
- Look both ways before crossing
- Don't use phone while crossing
- Wear visible clothing at night

**ROAD CONDITIONS:**
- Extra caution in rain (stopping distance increases)
- Watch for potholes
- Slow down in fog (use fog lights)
- Be alert for animals on highway

**INSURANCE REMINDER:**
- Keep insurance documents in vehicle
- Third-party insurance mandatory in Pakistan
- Comprehensive insurance recommended

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["school", "children", "kid", "safety", "bacha", "bacho"],
    reply: `**CHILDREN SAFETY GUIDE (PAKISTAN)**

**EMERGENCY PREPAREDNESS FOR CHILDREN:**

**Teach Children to Remember:**
1. **Emergency Numbers:**
   - Police: 15
   - Rescue: 1122
   - Parents' mobile numbers (memorize)
   - Home address with landmark

2. **What to Tell Operator:**
   - "My name is ___"
   - "I am at ___ (address/landmark)"
   - "I need help because ___"
   - Stay on line until told to hang up

**EARTHQUAKE DRILL FOR SCHOOLS:**
1. **DROP** under desk/table
2. **COVER** head and neck
3. **HOLD ON** to table leg
4. Stay until teacher says it's safe
5. Exit calmly using stairs (no running)
6. Go to designated assembly point

**FAMILY EMERGENCY PLAN:**

**Create Together:**
- Meeting point outside home (if separated)
- Meeting point outside neighborhood (if can't return home)
- Out-of-city contact person (to relay messages)
- Evacuation route from each room
- Where emergency supplies are kept

**Practice:**
- Fire drill every 3 months
- Earthquake drill every 6 months
- Walk evacuation routes together

**EMERGENCY KIT FOR CHILDREN:**
- Small flashlight
- Whistle (to signal location if trapped)
- Comfort item (small toy or photo)
- Snack bars and water bottle
- Copy of important documents in waterproof bag

**SCHOOL SAFETY:**

**Drop-off/Pick-up:**
- Authorized person list at school
- Child should know who can pick them up
- Code word for emergencies (known only to family)
- School should call parent if different person comes

**Teaching Children:**
- Stay with teacher during emergency at school
- Don't leave school premises without permission
- Report if stranger approaches them
- "Stranger danger" basics

**NATURAL DISASTER WITH CHILDREN:**

**During Earthquake:**
- Stay calm (children look to adults for cues)
- Protect their head and neck
- Reassure them after shaking stops
- Keep them with you during evacuation

**During Flood:**
- Keep child with you at all times
- Life jacket if available
- Reassure and distract with talking
- Don't let them play in floodwater (disease risk)

**During Heatwave:**
- Keep them indoors during peak hours
- Ensure frequent water intake
- Light cotton clothes
- Watch for signs of heat exhaustion (confusion, vomiting)

**MISSING CHILD:**

**Immediate Action:**
1. Search home thoroughly (closets, under beds, behind furniture)
2. Call family/friends where child might have gone
3. Check neighborhood (ask neighbors)
4. If not found in 15 minutes, call police: **15**
5. File report at police station
6. Share recent photo
7. Contact child's school/friends
8. Check local hospitals

**CHILD SAFETY AT HOME:**

**Daily:**
- Teach child not to open door for strangers
- Keep medicines/chemicals out of reach
- Cover electrical outlets
- Window guards on upper floors
- Supervise in kitchen and bathroom

**TRAUMA AFTER DISASTER:**

**Signs:**
- Nightmares, trouble sleeping
- Clingy behavior
- Regression (bedwetting, thumb sucking)
- Afraid to be alone

**How to Help:**
- Maintain routine (meals, bedtime at regular times)
- Limit disaster news exposure
- Let them express feelings (drawing, talking)
- Physical comfort (hugs, holding hand)
- Reassure: "We are safe now" "I will protect you"

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  },
  {
    keywords: ["lost", "missing", "person", "khoya", "ghaib"],
    reply: `**MISSING PERSON GUIDE (PAKISTAN)**

**IMMEDIATE ACTIONS (First 24 Hours Critical):**

**1. THOROUGH SEARCH:**
- Check entire home (closets, bathrooms, roof, basement)
- Check yard, garage, vehicle
- Ask neighbors if they've seen the person
- Contact friends and relatives
- Check workplace/school

**2. CALL POLICE IMMEDIATELY:**
- **Emergency: 15**
- **Do NOT wait 24 hours** - Report immediately
- File FIR (First Information Report) at police station
- Get copy of report (for hospitals and further follow-up)

**3. PROVIDE POLICE WITH:**
- Recent clear photograph
- Physical description (height, weight, clothing worn)
- Medical conditions or medications needed
- Last known location and time
- Who they were with
- Mobile number
- Vehicle details if applicable
- Bank/ATM card details (police can track usage)

**4. CHECK HOSPITALS:**
- Call emergency rooms in nearby hospitals
- Visit if possible (person may be unconscious/unable to identify)
- Provide photo and description

**5. CHECK RELIEF CAMPS (If During Disaster):**
- Visit all camps in area
- Leave photo and contact info at each camp
- Check with Red Crescent Society
- Contact NDMA/PDMA

**FOR MISSING CHILD:**

**Immediate (First Hour):**
1. Search home and neighborhood thoroughly
2. Call school/friends
3. Call police: **15** (don't wait)
4. Alert neighbors to watch
5. Post on local community groups

**Information for Police:**
- What child was wearing
- Any identifying marks
- Recent photo
- Friends' addresses
- Places child frequents

**FOR MISSING ELDERLY (Especially with Dementia):**

**Immediate:**
- Check familiar places they might wander to
- Alert neighbors (elderly may walk into wrong house)
- Check bus/train stations
- Call police immediately
- Check hospitals

**Prevention:**
- ID card with emergency contact in pocket/purse
- GPS tracker if possible
- Inform neighbors about condition
- Recent photo kept ready

**AFTER DISASTER (Flood, Earthquake):**

**Search Methods:**
1. **Hospitals:** Check all hospitals in affected area
2. **Relief Camps:** Visit each one, leave photos
3. **Makeshift Medical Centers**
4. **Morgues:** (difficult but necessary)
5. **Relatives in Other Cities:** May have evacuated there

**Organizations to Contact:**
- **Police: 15**
- **Local PDMA Office**
- **Red Crescent Society**
- **Local NGOs doing relief work**

**SOCIAL MEDIA:**
- Post photo with description
- Include: name, age, last seen location, contact number
- Share in local community groups
- Request shares

**HELPLINE NUMBERS:**

**National:**
- **Police: 15**
- **Edhi Foundation:** 115 (also help in searches)
- **Chhipa:** 1020 (Karachi)

**PREVENTION:**
- Keep recent photos updated
- Note identifying marks
- Share location with family (mobile app)
- Check in regularly if living separately
- Elderly should carry ID with emergency contact

**AFTER FINDING:**
- Medical check-up even if appears fine
- Police statement
- Trauma support if needed

**FALSE REPORTING:**
Filing false missing report is a crime. Ensure thorough search before reporting.

**NEED HELP? I can provide emergency numbers for your area. What is your location (city/province)?**`,
    askLocation: true
  }
];

const aiConfig = {
  apiUrl:
    window.location.protocol === "http:" ||
    window.location.protocol === "https:"
      ? "/api/chat"
      : "http://localhost:3000/api/chat",
  streamUrl:
    window.location.protocol === "http:" ||
    window.location.protocol === "https:"
      ? "/api/chat/stream"
      : "http://localhost:3000/api/chat/stream",
  healthUrl:
    window.location.protocol === "http:" ||
    window.location.protocol === "https:"
      ? "/health"
      : "http://localhost:3000/health",
  maxHistory: 8
};

const offlineOnly = true;
const conciseMode = true;

const aiHistory = [];

function setStatus(state, text) {
  if (!chatStatus || !statusText) return;
  chatStatus.classList.remove("online", "offline", "connecting");
  chatStatus.classList.add(state);
  statusText.textContent = text;
}

async function checkHealth() {
  if (offlineOnly) {
    setStatus("online", "Local mode");
    return true;
  }
  try {
    const response = await fetch(aiConfig.healthUrl, { cache: "no-store" });
    if (!response.ok) throw new Error("Health check failed");
    setStatus("online", "Online");
    return true;
  } catch (error) {
    setStatus("offline", "Offline");
    return false;
  }
}

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.style.whiteSpace = "pre-wrap";
  message.textContent = text;
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return message;
}

async function fetchReply(message) {
  const response = await fetch(aiConfig.apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      history: aiHistory.slice(-aiConfig.maxHistory * 2)
    })
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();
  const reply = (data.reply || "").trim();

  if (!reply) {
    throw new Error("Empty reply from API");
  }

  return reply;
}

async function streamReply(message, pendingMessage) {
  const response = await fetch(aiConfig.streamUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      history: aiHistory.slice(-aiConfig.maxHistory * 2)
    })
  });

  if (!response.ok || !response.body) {
    throw new Error(`Stream error: ${response.status}`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8");
  let buffer = "";
  let reply = "";
  let doneStreaming = false;

  while (!doneStreaming) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() || "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith("data:")) continue;
      const data = trimmed.slice(5).trim();
      if (data === "[DONE]") {
        doneStreaming = true;
        break;
      }

      try {
        const payload = JSON.parse(data);
        const delta = payload.delta || "";
        if (delta) {
          reply += delta;
          pendingMessage.textContent = reply;
          chatWindow.scrollTop = chatWindow.scrollHeight;
        }
      } catch (error) {
        continue;
      }
    }
  }

  if (!reply.trim()) {
    throw new Error("Empty reply from API");
  }

  return reply;
}

function getProvinceContacts(provinceKey) {
  switch (provinceKey) {
    case "punjab":
      return `**PUNJAB EMERGENCY CONTACTS:**
🚨 Rescue: ${emergencyContacts.punjab.rescue}
👮 Police: ${emergencyContacts.punjab.police}
🚑 Ambulance: ${emergencyContacts.punjab.ambulance}
🔥 Fire: ${emergencyContacts.punjab.fire}
📞 PDMA Punjab: ${emergencyContacts.punjab.pdma}
🏥 Major Hospitals: ${emergencyContacts.punjab.hospitals}`;
    case "sindh":
      return `**SINDH EMERGENCY CONTACTS:**
🚨 Rescue: ${emergencyContacts.sindh.rescue}
👮 Police: ${emergencyContacts.sindh.police}
🚑 Ambulance: ${emergencyContacts.sindh.ambulance}
🔥 Fire: ${emergencyContacts.sindh.fire}
📞 PDMA Sindh: ${emergencyContacts.sindh.pdma}
🏥 Major Hospitals: ${emergencyContacts.sindh.hospitals}`;
    case "kpk":
      return `**KHYBER PAKHTUNKHWA EMERGENCY CONTACTS:**
🚨 Rescue: ${emergencyContacts.kpk.rescue}
👮 Police: ${emergencyContacts.kpk.police}
🚑 Ambulance: ${emergencyContacts.kpk.ambulance}
🔥 Fire: ${emergencyContacts.kpk.fire}
📞 PDMA KP: ${emergencyContacts.kpk.pdma}
🏥 Major Hospitals: ${emergencyContacts.kpk.hospitals}`;
    case "balochistan":
      return `**BALOCHISTAN EMERGENCY CONTACTS:**
🚨 Rescue: ${emergencyContacts.balochistan.rescue}
👮 Police: ${emergencyContacts.balochistan.police}
🚑 Ambulance: ${emergencyContacts.balochistan.ambulance}
🔥 Fire: ${emergencyContacts.balochistan.fire}
📞 PDMA Balochistan: ${emergencyContacts.balochistan.pdma}
🏥 Major Hospitals: ${emergencyContacts.balochistan.hospitals}`;
    case "islamabad":
      return `**ISLAMABAD EMERGENCY CONTACTS:**
🚨 Rescue: ${emergencyContacts.islamabad.rescue}
👮 Police: ${emergencyContacts.islamabad.police}
🚑 Ambulance: ${emergencyContacts.islamabad.ambulance}
🔥 Fire: ${emergencyContacts.islamabad.fire}
🏥 Major Hospitals: ${emergencyContacts.islamabad.hospitals}`;
    case "azadkashmir":
      return `**AZAD KASHMIR EMERGENCY CONTACTS:**
🚨 Rescue: ${emergencyContacts.azadkashmir.rescue}
👮 Police: ${emergencyContacts.azadkashmir.police}
🚑 Ambulance: ${emergencyContacts.azadkashmir.ambulance}
🔥 Fire: ${emergencyContacts.azadkashmir.fire}
📞 SDMA AJK: ${emergencyContacts.azadkashmir.sdma}
🏥 Major Hospitals: ${emergencyContacts.azadkashmir.hospitals}`;
    default:
      return `**NATIONWIDE EMERGENCY CONTACTS:**
🚨 Rescue: 1122
👮 Police: 15
🚑 Edhi Ambulance: 115
🔥 Fire: 16

For specific numbers, please provide your province or city.`;
  }
}

function getLocationContacts(location) {
  const locationInfo = detectLocation(location || "");
  const cityProfile = locationInfo?.cityProfile;
  const provinceKey = locationInfo?.provinceKey;
  const profileText = cityProfile ? `${formatCityProfile(cityProfile)}\n\n` : "";
  return profileText + getProvinceContacts(provinceKey);
}

function isAcknowledgement(text) {
  return /(thanks|thank you|thx|shukriya|ok|okay|theek|done|alright|jazakallah)/i.test(text);
}

function getAcknowledgementReply() {
  const replies = [
    "You're welcome. If you need more help, tell me the issue (e.g., flood, earthquake, fire, gas leak).",
    "Anytime. Want more guidance? Try: dengue, heatwave, storm, accident, power outage.",
    "Glad to help. If you're safe, you can ask for a checklist or emergency contacts by city.",
    "No problem. Ask about any hazard or type your city for contacts.",
    "خوشی ہوئی مدد کر کے۔ اگر مزید رہنمائی چاہیے تو مسئلہ بتائیں (مثلاً سیلاب، زلزلہ، آگ، گیس لیک).",
    "کوئی بات نہیں۔ مزید معلومات کے لیے اپنا شہر بتائیں یا موضوع لکھیں (جیسے ڈینگی، ہیٹ ویو).",
    "ہمیشہ حاضر۔ اگر آپ محفوظ ہیں تو چیک لسٹ یا ایمرجنسی رابطے مانگ سکتے ہیں۔",
    "ٹھیک ہے۔ آپ کسی بھی خطرے کے بارے میں پوچھ سکتے ہیں یا شہر کا نام لکھیں۔"
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}

function isMenuRequest(text) {
  return /(menu|options|help|guide list|list|commands|topics|kya|kya madad|madad|menu please|options please)/i.test(text);
}

function isExtraInfoRequest(text) {
  return /(more info|more information|details|detail|explain|why|cause|prevention|symptom|symptoms|steps|tips|guide)/i.test(text);
}

function isAverageRequest(text) {
  return /(average|how many|number of lives|lives saved|estimate)/i.test(text);
}

function isFollowUp(text) {
  return /(can't|cannot|unable|trapped|stuck|inside|no way out|evacuate|go outside|not going outside|blocked)/i.test(text);
}

function getExtraInfoForTopic(topic) {
  switch (topic) {
    case "earthquake":
      return "**EXTRA EARTHQUAKE INFO:**\n\n• Causes: Tectonic plate movement along faults\n• High‑risk areas: AJK, northern KPK, Balochistan, Islamabad region\n• Prevention: Follow building codes, secure heavy furniture, keep emergency kit\n\nWant tips for home safety or emergency kit?";
    case "flood":
      return "**EXTRA FLOOD INFO:**\n\n• Causes: Heavy monsoon rain, river overflow, poor drainage\n• High‑risk areas: River plains in Punjab/Sindh, low‑lying urban zones\n• Prevention: Clear drains, elevate valuables, prepare evacuation plan\n\nNeed a quick home checklist?";
    case "health":
      return "**EXTRA HEALTH INFO:**\n\n• Dengue symptoms: High fever, severe headache, body pain, rash\n• Prevention: Remove standing water, use nets/repellent\n• When to see doctor: High fever >101°F, bleeding, severe vomiting\n\nTell me symptoms for specific guidance.";
    case "fire":
      return "**EXTRA FIRE INFO:**\n\n• Fire extinguisher PASS method: Pull, Aim, Squeeze, Sweep\n• Electrical fire: Never use water, use CO₂ or dry powder\n• Smoke safety: Crawl low and cover nose/mouth with cloth\n\nDo you want evacuation steps or extinguisher guidance?";
    case "gas":
      return "**EXTRA GAS LEAK INFO:**\n\n• Smell test: Strong odor = leak likely\n• Prevention: Regular soap‑water checks on joints\n• Safety: No switches, no flames, ventilate immediately\n\nTell me if LPG cylinder or Sui gas line.";
    case "accident":
      return "**EXTRA ROAD ACCIDENT INFO:**\n\n• First steps: Secure scene, check injuries, call 1122\n• Do not move injured unless fire risk\n• Document: Photos, witness contacts, vehicle info\n\nNeed a step‑by‑step checklist?";
    default:
      return "I can provide more details. Tell me which topic you want extra guidance on.";
  }
}

function getFirePreventionResponse(userText, textLower) {
  if (/(kitchen|oil|grease|stove|cooking)/i.test(textLower)) {
    return {
      reply: "**KITCHEN FIRE SAFETY:**\n\n- Never leave cooking unattended\n- Keep a lid nearby to smother oil fires\n- Turn off burner if pan catches fire\n- Do NOT use water on oil/grease fires\n- Keep towels/curtains away from flame\n- Keep children away from stove\n\nIf fire grows or smoke fills the room, evacuate and call Fire 16 or Rescue 1122.",
      addNote: true
    };
  }

  if (/(electrical|wiring|socket|short|circuit|appliance)/i.test(textLower)) {
    return {
      reply: "**ELECTRICAL FIRE PREVENTION:**\n\n- Do not overload sockets or extension boards\n- Replace frayed wires and loose plugs\n- Use correct fuse/MCB ratings\n- Unplug appliances when not in use\n- Keep water away from outlets\n- Use Class C or dry powder extinguisher\n\nIf an electrical fire starts, cut power from the main switch if safe.",
      addNote: true
    };
  }

  if (/(extinguisher|pass|fire extinguisher)/i.test(textLower)) {
    return {
      reply: "**FIRE EXTINGUISHER (PASS):**\n\n1. Pull the pin\n2. Aim at the base of the fire\n3. Squeeze the handle\n4. Sweep side to side\n\nUse only if the fire is small and the exit is behind you.",
      addNote: true
    };
  }

  if (/(escape|evacuation|plan|drill|exit|route)/i.test(textLower)) {
    return {
      reply: "**EMERGENCY ESCAPE PLAN:**\n\n- Identify two exits from each room\n- Keep keys near the exit door\n- Practice a family drill every 3 months\n- Pick a safe meeting point outside\n- Teach children not to hide under beds\n- Crawl low under smoke\n\nIf you cannot evacuate, close doors, seal gaps with wet cloth, and signal from a window.",
      addNote: true
    };
  }

  if (/(contacts|numbers|helpline|emergency|fire brigade|rescue)/i.test(textLower)) {
    const locationInfo = detectLocation(userText);
    if (locationInfo) {
      return { reply: getLocationContacts(userText), addNote: false };
    }
    if (userLocation) {
      return { reply: getLocationContacts(userLocation), addNote: false };
    }
    return {
      reply: "Tell me your city or province for emergency contacts.",
      addNote: false,
      needsLocation: true
    };
  }

  return null;
}

function getFollowUpResponse(textLower, topicKey) {
  const topic = responses.find(r => r.topic === topicKey);

  if (topicKey === "fire") {
    if (/(unable|can't|cannot|trapped|inside|stuck|no way out)/i.test(textLower)) {
      if (topic && topic.scenarios && topic.scenarios.trapped) {
        return topic.scenarios.trapped + "\n\nIf you can, call Fire 16 or Rescue 1122 from a safe spot.";
      }
      return "If you cannot go outside: stay low, close doors, seal gaps with wet cloth, go to a window and signal for help, call 1122.";
    }
    return getExtraInfoForTopic("fire");
  }

  if (topicKey === "flood") {
    if (/(cannot|can't|unable|trapped|no way out|blocked|evacuate)/i.test(textLower)) {
      if (topic && topic.scenarios && topic.scenarios.active_flood && topic.scenarios.active_flood.cannot_evacuate) {
        return topic.scenarios.active_flood.cannot_evacuate;
      }
      return "If you cannot evacuate: move to the highest floor/roof, signal for help, call Rescue 1122, and stay away from water.";
    }
    return getExtraInfoForTopic("flood");
  }

  if (topicKey === "earthquake") {
    if (/(trapped|inside|stuck|cannot|get out|unable)/i.test(textLower)) {
      if (topic && topic.scenarios && topic.scenarios.happening_now && topic.scenarios.happening_now.unsafe) {
        return topic.scenarios.happening_now.unsafe;
      }
      return "If trapped: cover your mouth, tap on pipes/walls, and call 1122 if possible. Avoid moving through debris.";
    }
    return getExtraInfoForTopic("earthquake");
  }

  return getExtraInfoForTopic(topicKey);
}

function getReply(userText) {
  const text = userText.toLowerCase();
  
  if (isAverageRequest(text)) {
    return "I can’t provide a numeric estimate. I can explain the safety steps and why they help if you want.";
  }

  if (isMenuRequest(text)) {
    return "Here are quick options you can ask about:\n\n• Earthquake\n• Flood\n• Heatwave\n• Storm/Cyclone\n• Dengue/Health\n• Fire\n• Gas leak\n• Road accident\n• Power outage\n• Water contamination\n• Children safety\n\nAlso, type your city for emergency contacts.";
  }

  if (isAcknowledgement(text)) {
    conversationState = { topic: null, scenario: {}, step: 0 };
    lastTopic = null;
    return getAcknowledgementReply();
  }

  const firePrevention = getFirePreventionResponse(userText, text);
  if (firePrevention) {
    lastTopic = "fire";
    if (firePrevention.needsLocation) {
      awaitingLocation = true;
    }
    return firePrevention.addNote
      ? addLifeSavingNote(firePrevention.reply, "fire")
      : firePrevention.reply;
  }
  
  // Check if user is providing location for emergency contacts
  if (awaitingLocation) {
    awaitingLocation = false;
    userLocation = userText;
    return getLocationContacts(userText);
  }
  
  // Check if we're in an active conversation
  if (conversationState.topic) {
    return handleConversation(userText, text);
  }
  
  // Check for location in message
  const locationInfo = detectLocation(userText);
  if (locationInfo) {
    userLocation = locationInfo.cityProfile
      ? locationInfo.cityProfile.nameEn
      : locationInfo.provinceKey;
    if (lastTopic && !conversationState.topic) {
      return getLocationContacts(userText);
    }
  }
  
  // Find matching topic
  const match = responses.find((item) => item.keywords.some((k) => text.includes(k)));
  if (match) {
    lastTopic = match.topic;
    if (conciseMode) {
      return getConciseReply(match, userText, text);
    }

    // Start new conversation
    conversationState.topic = match.topic;
    conversationState.step = 0;
    conversationState.scenario = {};
    if (/(we|family|children|people|others|group)/i.test(text)) {
      conversationState.scenario.needsCount = true;
    }

    // Ask first question
    return match.questions[0].question;
  }

  const guideMatch = generalGuides.find((item) => item.keywords.some((k) => text.includes(k)));
  if (guideMatch) {
    lastTopic = guideMatch.topic || lastTopic;
    if (guideMatch.askLocation) {
      awaitingLocation = true;
    }
    return guideMatch.reply;
  }

  if (lastTopic && (isExtraInfoRequest(text) || isFollowUp(text))) {
    return getFollowUpResponse(text, lastTopic);
  }
  
  return "I can help with Pakistan‑specific disasters and daily life problems. Try asking about:\n\n• Natural disasters (earthquakes, floods, storms, landslides)\n• Health emergencies (dengue, malaria, food poisoning, fever)\n• Safety issues (gas leaks, fires, electrical problems, road accidents)\n• Water safety and contamination\n• Children safety and missing persons\n\nWhat would you like to know?";
}

function getConciseReply(topic, userText, textLower) {
  switch (topic.topic) {
    case "earthquake":
      return handleEarthquakeConversation(userText, textLower, topic);
    case "flood":
      return handleFloodConversation(userText, textLower, topic, {});
    case "health":
      return handleHealthConversation(userText, textLower, topic);
    case "fire":
      return handleFireConversation(userText, textLower, topic);
    case "gas":
      return handleGasConversation(userText, textLower, topic);
    case "accident":
      return handleAccidentConversation(userText, textLower, topic);
    default:
      return getExtraInfoForTopic(topic.topic);
  }
}

function handleConversation(userText, textLower) {
  const currentTopic = responses.find(r => r.topic === conversationState.topic);
  if (!currentTopic) {
    conversationState = { topic: null, scenario: {}, step: 0 };
    return "Let's start over. What do you need help with?";
  }

  if (isAcknowledgement(textLower)) {
    conversationState = { topic: null, scenario: {}, step: 0 };
    lastTopic = null;
    return getAcknowledgementReply();
  }

  if (isExtraInfoRequest(textLower)) {
    return getExtraInfoForTopic(currentTopic.topic);
  }

  if (isMenuRequest(textLower)) {
    return "Quick topics:\n\n• Earthquake\n• Flood\n• Heatwave\n• Storm/Cyclone\n• Dengue/Health\n• Fire\n• Gas leak\n• Road accident\n• Power outage\n• Water contamination\n• Children safety\n\nType any topic or your city for contacts.";
  }

  if (isFollowUp(textLower)) {
    return getFollowUpResponse(textLower, currentTopic.topic);
  }

  if (isAverageRequest(textLower)) {
    return "I can’t provide a numeric estimate. I can explain the safety steps and why they help if you want.";
  }

  lastTopic = currentTopic.topic;

  if (conversationState.scenario.needsCount && !conversationState.scenario.countAsked) {
    conversationState.scenario.countAsked = true;
    return "How many people are with you or affected?";
  }

  if (conversationState.scenario.countAsked && !conversationState.scenario.countCaptured) {
    conversationState.scenario.peopleCount = userText;
    conversationState.scenario.countCaptured = true;
  }

  conversationState.step++;

  const totalQuestions = currentTopic.questions ? currentTopic.questions.length : 0;
  const currentQuestion = currentTopic.questions?.[conversationState.step - 1];
  if (currentQuestion?.collectInfo?.length) {
    currentQuestion.collectInfo.forEach((key) => {
      conversationState.scenario[key] = userText;
      if (key === "location") {
        userLocation = userText;
      }
    });
  }

  if (conversationState.step < totalQuestions) {
    return currentTopic.questions[conversationState.step].question;
  }

  const combinedText = Object.values(conversationState.scenario).join(" ").toLowerCase();
  
  // Parse user's response based on topic
  switch (conversationState.topic) {
    case "earthquake":
      return handleEarthquakeConversation(userText, combinedText, currentTopic);
    
    case "flood":
      return handleFloodConversation(userText, combinedText, currentTopic, conversationState.scenario);
    
    case "health":
      return handleHealthConversation(userText, combinedText, currentTopic);
    
    case "fire":
      return handleFireConversation(userText, combinedText, currentTopic);
    
    case "gas":
      return handleGasConversation(userText, combinedText, currentTopic);
    
    case "accident":
      return handleAccidentConversation(userText, combinedText, currentTopic);
    
    default:
      conversationState = { topic: null, scenario: {}, step: 0 };
      return "I need more information. Could you describe your situation again?";
  }
}

function handleEarthquakeConversation(userText, textLower, topic) {
  const isHappening = textLower.includes("now") || textLower.includes("happening") || 
                     textLower.includes("current") || textLower.includes("right now");
  
  const isSafe = textLower.includes("safe") || textLower.includes("yes") || 
                 textLower.includes("ok") || textLower.includes("fine");
  
  const isUnsafe = textLower.includes("unsafe") || textLower.includes("no") || 
                   textLower.includes("trapped") || textLower.includes("help");
  
  const locationInfo = detectLocation(userText);
  if (locationInfo) {
    userLocation = locationInfo.cityProfile
      ? locationInfo.cityProfile.nameEn
      : locationInfo.provinceKey;
  }
  
  let response = "";
  
  if (isHappening) {
    if (isUnsafe) {
      response = addLifeSavingNote(topic.scenarios.happening_now.unsafe, "earthquake");
    } else {
      response = addLifeSavingNote(topic.scenarios.happening_now.safe, "earthquake");
    }
    
    if (userLocation) {
      response += "\n\n" + getLocationContacts(userLocation);
    }
  } else {
    response = addLifeSavingNote(topic.scenarios.preparedness, "earthquake");
  }
  
  conversationState = { topic: null, scenario: {}, step: 0 };
  return response;
}

function handleFloodConversation(userText, textLower, topic, scenarioData = {}) {
  const timingText = (scenarioData.timing || "").toLowerCase();
  const waterText = (scenarioData.water_level || "").toLowerCase();
  const evacText = (scenarioData.evacuation || "").toLowerCase();
  const locationText = (scenarioData.location || "").toLowerCase();

  const isActive = timingText.includes("now") || timingText.includes("happening") ||
                  timingText.includes("yes") || timingText.includes("flooding") ||
                  textLower.includes("now") || textLower.includes("happening") ||
                  textLower.includes("flooding");
  
  const waterEntering = waterText.includes("yes") || waterText.includes("enter") ||
                       waterText.includes("inside") || waterText.includes("water") ||
                       textLower.includes("entering") || textLower.includes("water in") ||
                       textLower.includes("inside");
  
  let canEvacuate = true;
  if (evacText) {
    if (/(no|cannot|can't|unable|stuck|trapped)/i.test(evacText)) {
      canEvacuate = false;
    } else if (/(yes|can|able)/i.test(evacText)) {
      canEvacuate = true;
    }
  } else if (/(no|cannot|can't|unable|stuck|trapped)/i.test(textLower)) {
    canEvacuate = false;
  }
  
  const locationInfo = detectLocation(`${locationText} ${textLower}`);
  if (locationInfo) {
    userLocation = locationInfo.cityProfile
      ? locationInfo.cityProfile.nameEn
      : locationInfo.provinceKey;
  }
  
  let response = "";
  
  if (isActive || waterEntering) {
    if (canEvacuate) {
      response = addLifeSavingNote(topic.scenarios.active_flood.can_evacuate, "flood");
    } else {
      response = addLifeSavingNote(topic.scenarios.active_flood.cannot_evacuate, "flood");
    }
    
    if (userLocation) {
      response += "\n\n" + getLocationContacts(userLocation);
    }
  } else {
    response = addLifeSavingNote(topic.scenarios.preparing, "flood");
  }
  
  conversationState = { topic: null, scenario: {}, step: 0 };
  return response;
}

function handleHealthConversation(userText, textLower, topic) {
  const hasFever = textLower.includes("fever") || textLower.includes("bukhar");
  const hasHeadache = textLower.includes("headache") || textLower.includes("head");
  const hasBodyPain = textLower.includes("body pain") || textLower.includes("pain");
  const hasVomiting = textLower.includes("vomit") || textLower.includes("nausea");
  const hasDiarrhea = textLower.includes("diarrhea") || textLower.includes("loose");
  const hasStomach = textLower.includes("stomach") || textLower.includes("pet");
  
  const locationInfo = detectLocation(userText);
  if (locationInfo) {
    userLocation = locationInfo.cityProfile
      ? locationInfo.cityProfile.nameEn
      : locationInfo.provinceKey;
  }
  
  let response = "";
  
  if (hasFever && (hasHeadache || hasBodyPain)) {
    response = addLifeSavingNote(topic.scenarios.dengue_suspected, "health");
  } else if ((hasVomiting || hasDiarrhea || hasStomach)) {
    response = addLifeSavingNote(topic.scenarios.food_poisoning, "health");
  } else if (hasFever) {
    response = addLifeSavingNote("**FEVER MANAGEMENT:**\n\n1. Take Paracetamol 500mg (every 6 hours)\n2. Drink plenty of fluids\n3. Rest\n4. Monitor temperature\n\n⚠️ **See doctor if:**\n- Fever >3 days\n- Very high (>103°F/39.4°C)\n- Difficulty breathing\n- Severe headache\n- Rash appears\n\nNeed hospital contacts? Tell me your city.", "health");
  } else {
    response = addLifeSavingNote("Based on symptoms, I recommend:\n\n1. Monitor symptoms closely\n2. Stay hydrated\n3. Rest\n4. Consult doctor if symptoms worsen\n\n⚠️ Seek immediate care for:\n- Difficulty breathing\n- Chest pain\n- Severe weakness\n- Bleeding\n\nWhere are you located for medical facility contacts?", "health");
  }
  
  if (userLocation) {
    response += "\n\n" + getLocationContacts(userLocation);
  }
  
  conversationState = { topic: null, scenario: {}, step: 0 };
  return response;
}

function handleFireConversation(userText, textLower, topic) {
  const prevention = getFirePreventionResponse(userText, textLower);
  if (prevention && !/(now|yes|happening)/i.test(textLower)) {
    if (prevention.needsLocation) {
      awaitingLocation = true;
    }
    const preventionReply = prevention.addNote
      ? addLifeSavingNote(prevention.reply, "fire")
      : prevention.reply;
    conversationState = { topic: null, scenario: {}, step: 0 };
    return preventionReply;
  }

  const isNow = textLower.includes("now") || textLower.includes("yes") || 
               textLower.includes("happening");
  
  const isSmall = textLower.includes("small") || textLower.includes("little");
  const isLarge = textLower.includes("large") || textLower.includes("big") || 
                 textLower.includes("spreading");
  const isTrapped = textLower.includes("trapped") || textLower.includes("stuck") || 
                   textLower.includes("inside") || textLower.includes("cannot get out");
  
  const locationInfo = detectLocation(userText);
  if (locationInfo) {
    userLocation = locationInfo.cityProfile
      ? locationInfo.cityProfile.nameEn
      : locationInfo.provinceKey;
  }
  
  let response = "";
  
  if (isNow) {
    if (isTrapped) {
      response = addLifeSavingNote(topic.scenarios.trapped, "fire");
    } else if (isLarge) {
      response = addLifeSavingNote(topic.scenarios.active_large, "fire");
    } else {
      response = addLifeSavingNote(topic.scenarios.active_small, "fire");
    }
    
    if (userLocation) {
      response += "\n\n" + getLocationContacts(userLocation);
    }
  } else {
    response = addLifeSavingNote("**FIRE PREVENTION & SAFETY:**\n\nWhat would you like to know?\n\n1. Kitchen fire safety\n2. Electrical fire prevention\n3. Fire extinguisher use\n4. Emergency escape planning\n5. Emergency contacts for your area", "fire");
  }
  
  conversationState = { topic: null, scenario: {}, step: 0 };
  return response;
}

function handleGasConversation(userText, textLower, topic) {
  const isActive = textLower.includes("yes") || textLower.includes("smell") || 
                  textLower.includes("now") || textLower.includes("leaking");
  
  const hasEvacuated = textLower.includes("outside") || textLower.includes("evacuated") || 
                      textLower.includes("out");
  
  const locationInfo = detectLocation(userText);
  if (locationInfo) {
    userLocation = locationInfo.cityProfile
      ? locationInfo.cityProfile.nameEn
      : locationInfo.provinceKey;
  }
  
  let response = "";
  
  if (isActive) {
    response = addLifeSavingNote(topic.scenarios.active_leak, "gas");
    
    if (userLocation) {
      response += "\n\n" + getLocationContacts(userLocation);
    }
  } else {
    response = addLifeSavingNote(topic.scenarios.prevention, "gas");
  }
  
  conversationState = { topic: null, scenario: {}, step: 0 };
  return response;
}

function handleAccidentConversation(userText, textLower, topic) {
  const justHappened = textLower.includes("yes") || textLower.includes("now") || 
                      textLower.includes("just");
  
  const hasInjuries = textLower.includes("injury") || textLower.includes("injured") || 
                     textLower.includes("hurt") || textLower.includes("blood");
  
  const noInjuries = textLower.includes("no injury") || textLower.includes("minor") || 
                    textLower.includes("just damage");
  
  const locationInfo = detectLocation(userText);
  if (locationInfo) {
    userLocation = locationInfo.cityProfile
      ? locationInfo.cityProfile.nameEn
      : locationInfo.provinceKey;
  }
  
  let response = "";
  
  if (justHappened) {
    if (hasInjuries) {
      response = addLifeSavingNote(topic.scenarios.with_injuries, "accident");
    } else if (noInjuries) {
      response = addLifeSavingNote(topic.scenarios.no_injuries, "accident");
    } else {
      response = addLifeSavingNote("**ACCIDENT RESPONSE:**\n\n⚠️ First, check for injuries carefully.\n\nIf anyone is hurt:\n📞 Call Rescue 1122 immediately\n\nIf no injuries:\n1. Move vehicles to safe spot\n2. Exchange information\n3. Document with photos\n\nTell me if there are injuries so I can provide specific guidance.", "accident");
    }
    
    if (userLocation) {
      response += "\n\n" + getLocationContacts(userLocation);
    }
  } else {
    response = addLifeSavingNote("**ROAD SAFETY INFO:**\n\nWhat do you need?\n\n1. What to do after accident\n2. How to help at accident scene\n3. Insurance claim process\n4. Prevention tips\n5. Emergency contacts for your area", "accident");
  }
  
  conversationState = { topic: null, scenario: {}, step: 0 };
  return response;
}

async function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  chatInput.value = "";

  const pendingMessage = addMessage("Thinking...", "bot");

  if (sendBtn) sendBtn.disabled = true;
  chatInput.disabled = true;
  setStatus("online", "Local mode");

  try {
    const reply = getReply(text);
    pendingMessage.textContent = reply;
  } catch (error) {
    setStatus("offline", "Local error");
    pendingMessage.textContent =
      "Something went wrong locally. Please retype your request.";
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    chatInput.disabled = false;
    chatInput.focus();
  }
}

if (chatStatus) {
  if (!offlineOnly) {
    checkHealth();
    setInterval(checkHealth, 30000);
  } else {
    setStatus("online", "Local mode");
  }
}

if (sendBtn) {
  sendBtn.addEventListener("click", sendMessage);
}

if (chatInput) {
  chatInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") sendMessage();
  });
}
