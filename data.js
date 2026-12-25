// id, letter, Arabic name (spoken), Bangla name, English name, Bangla makhraj, English makhraj
const LETTERS = [
  ['alif','ا','أَلِفْ','আলিফ','Alif','মুখ ও গলার খালি জায়গা থেকে (মাদ্দের আলিফ)','Open space of mouth and throat (as a long vowel)'],
  ['ba','ب','بَاءْ','বা','Ba','দুই ঠোঁটের ভেজা অংশ','Wet part of both lips'],
  ['ta','ت','تَاءْ','তা','Ta','জিহ্বার আগা ও উপরের সামনের দাঁতের গোড়া','Tongue tip at the root of the upper front teeth'],
  ['tha','ث','ثَاءْ','ছা','Tha','জিহ্বার আগা ও উপরের দাঁতের কিনারা','Tongue tip at the edge of the upper teeth'],
  ['jeem','ج','جِيمْ','জীম','Jeem','জিহ্বার মাঝখান ও উপরের তালু','Middle of the tongue against the palate'],
  ['hha','ح','حَاءْ','হা','Haa','গলার মাঝখান','Middle of the throat'],
  ['kha','خ','خَاءْ','খ','Kha','গলার উপরের অংশ, ভরাট','Upper throat, heavy'],
  ['dal','د','دَالْ','দাল','Dal','জিহ্বার আগা ও উপরের দাঁতের গোড়া','Tongue tip at the root of the upper teeth'],
  ['dhal','ذ','ذَالْ','যাল','Dhal','জিহ্বার আগা ও উপরের দাঁতের কিনারা','Tongue tip at the edge of the upper teeth'],
  ['ra','ر','رَاءْ','র','Ra','জিহ্বার আগার পিঠ ও তালু','Tip of the tongue near the gum ridge'],
  ['zay','ز','زَايْ','ঝা','Zay','জিহ্বার আগা ও নিচের দাঁত, শিস','Tongue tip near lower teeth, whistling'],
  ['seen','س','سِينْ','সীন','Seen','জিহ্বার আগা ও নিচের দাঁত, হালকা শিস','Tongue tip near lower teeth, light whistle'],
  ['sheen','ش','شِينْ','শীন','Sheen','জিহ্বার মাঝখান ও তালু','Middle of the tongue and palate'],
  ['sad','ص','صَادْ','ছোয়াদ','Sad','জিহ্বার আগা ও নিচের দাঁত, ভরাট শিস','Tongue tip near lower teeth, heavy whistle'],
  ['dad','ض','ضَادْ','দ্বোয়াদ','Dad','জিহ্বার পাশ ও উপরের মাড়ির দাঁত','Side of the tongue on the upper molars'],
  ['tah','ط','طَاءْ','ত্বা','Taa','জিহ্বার আগা ও দাঁতের গোড়া, ভরাট','Tongue tip at tooth root, heavy'],
  ['zah','ظ','ظَاءْ','জ্বা','Zaa','জিহ্বার আগা ও দাঁতের কিনারা, ভরাট','Tongue tip at tooth edge, heavy'],
  ['ayn','ع','عَيْنْ','আইন','Ayn','গলার মাঝখান','Middle of the throat'],
  ['ghayn','غ','غَيْنْ','গইন','Ghayn','গলার উপরের অংশ','Upper throat'],
  ['fa','ف','فَاءْ','ফা','Fa','উপরের দাঁতের আগা ও নিচের ঠোঁট','Upper teeth on the lower lip'],
  ['qaf','ق','قَافْ','ক্বফ','Qaf','জিহ্বার গোড়া ও নরম তালু','Back of the tongue against the soft palate'],
  ['kaf','ك','كَافْ','কাফ','Kaf','ক্বফের একটু সামনে','Slightly forward of Qaf'],
  ['lam','ل','لَامْ','লাম','Lam','জিহ্বার আগার কিনারা ও মাড়ি','Edge of the tongue tip on the gums'],
  ['meem','م','مِيمْ','মীম','Meem','দুই ঠোঁটের শুকনো অংশ','Dry part of both lips'],
  ['noon','ن','نُونْ','নূন','Noon','জিহ্বার আগা ও মাড়ি','Tongue tip on the gums'],
  ['ha','ه','هَاءْ','হা (গোল)','Ha','গলার শেষ প্রান্ত (বুকের দিকে)','Deepest part of the throat'],
  ['waw','و','وَاوْ','ওয়াও','Waw','দুই ঠোঁট গোল করে','Rounded lips'],
  ['hamza','ء','هَمْزَةْ','হামযাহ','Hamza','গলার শেষ প্রান্ত','Deepest part of the throat'],
  ['ya','ي','يَاءْ','ইয়া','Ya','জিহ্বার মাঝখান ও তালু','Middle of the tongue and palate'],
];

// mark, Bangla name, English name
const HARAKAT = [
  ['\u064E','ফাতহা (যবর)','Fatha'], ['\u0650','কাসরা (যের)','Kasra'], ['\u064F','দম্মা (পেশ)','Damma'],
  ['\u064B','দুই যবর','Fathatan'], ['\u064D','দুই যের','Kasratan'], ['\u064C','দুই পেশ','Dammatan'],
  ['\u0652','সুকূন (জযম)','Sukun'], ['\u0651\u064E','তাশদীদ + যবর','Shadda + Fatha'],
];

const SURAHS = [
  [1,'الفاتحة','Al-Fatihah'],[78,'النبأ','An-Naba'],[79,'النازعات','An-Naziat'],[80,'عبس','Abasa'],[81,'التكوير','At-Takwir'],
  [82,'الانفطار','Al-Infitar'],[83,'المطففين','Al-Mutaffifin'],[84,'الانشقاق','Al-Inshiqaq'],[85,'البروج','Al-Buruj'],
  [86,'الطارق','At-Tariq'],[87,'الأعلى','Al-Ala'],[88,'الغاشية','Al-Ghashiyah'],[89,'الفجر','Al-Fajr'],[90,'البلد','Al-Balad'],
  [91,'الشمس','Ash-Shams'],[92,'الليل','Al-Layl'],[93,'الضحى','Ad-Duha'],[94,'الشرح','Ash-Sharh'],[95,'التين','At-Tin'],
  [96,'العلق','Al-Alaq'],[97,'القدر','Al-Qadr'],[98,'البينة','Al-Bayyinah'],[99,'الزلزلة','Az-Zalzalah'],[100,'العاديات','Al-Adiyat'],
  [101,'القارعة','Al-Qariah'],[102,'التكاثر','At-Takathur'],[103,'العصر','Al-Asr'],[104,'الهمزة','Al-Humazah'],[105,'الفيل','Al-Fil'],
  [106,'قريش','Quraysh'],[107,'الماعون','Al-Maun'],[108,'الكوثر','Al-Kawthar'],[109,'الكافرون','Al-Kafirun'],[110,'النصر','An-Nasr'],
  [111,'المسد','Al-Masad'],[112,'الإخلاص','Al-Ikhlas'],[113,'الفلق','Al-Falaq'],[114,'الناس','An-Nas'],
];
