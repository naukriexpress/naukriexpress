export type SchemeCategory =
  | "Women & Girls"
  | "Children & Mothers"
  | "Students & Scholarships"
  | "Senior Citizens"
  | "Farmers"
  | "Health & Medical"
  | "Disability & Social Security"
  | "Food & Basic Needs"
  | "Youth & Employment";

export type MaharashtraScheme = {
  slug: string;
  name: string;
  category: SchemeCategory;
  audience: string;
  department: string;
  schemeLevel: "Maharashtra State" | "Central scheme available in Maharashtra" | "Joint scheme";
  benefit: string;
  eligibility: string[];
  documents: string[];
  documentStatus: "verified" | "partial" | "not-published";
  documentNote: string;
  applicationMode: string;
  statusNote: string;
  applyLabel: string;
  applyUrl: string;
  officialUrl: string;
  sources: Array<{ label: string; url: string }>;
  tags: string[];
};

export const SCHEMES_LAST_REVIEWED = "02 January 2027";
export const MAHADBT_2026_27_URL = "https://mahadbt2.maharashtra.gov.in/";
export const MAHADBT_FARMER_URL = "https://mahadbt.maharashtra.gov.in/Farmer/AgriLogin/AgriLogin";

export const MAHARASHTRA_SCHEMES: MaharashtraScheme[] = [
  {
    slug: "mukhyamantri-majhi-ladki-bahin-yojana",
    name: "मुख्यमंत्री माझी लाडकी बहीण योजना",
    category: "Women & Girls",
    audience: "पात्र महिला, वय 21 ते 65 वर्षे",
    department: "महिला व बाल विकास विभाग, महाराष्ट्र",
    schemeLevel: "Maharashtra State",
    benefit: "पात्र महिलेला DBT द्वारे दरमहा ₹1,500. एकाच कुटुंबातील एका अविवाहित महिलेसह पात्र विवाहित, विधवा, घटस्फोटित, परित्यक्ता व निराधार महिलांचा समावेश अधिकृत निकषांनुसार होतो.",
    eligibility: [
      "महाराष्ट्र राज्याची रहिवासी असणे आवश्यक.",
      "वय किमान 21 वर्षे व कमाल 65 वर्षे.",
      "कुटुंबाचे वार्षिक उत्पन्न ₹2.50 लाखांपेक्षा जास्त नसावे.",
      "स्वतःचे आधार-संलग्न बँक खाते आवश्यक.",
      "अधिकृत अपात्रता निकष (उदा. आयकरदाता कुटुंब, विशिष्ट सरकारी नोकरी/निवृत्तीवेतन इ.) अर्जापूर्वी अधिकृत पोर्टलवर तपासा."
    ],
    documents: [
      "लाभार्थी महिलेचे आधार कार्ड (अर्जातील नाव आधारशी जुळावे).",
      "महाराष्ट्र अधिवास प्रमाणपत्र; उपलब्ध नसल्यास अधिकृत यादीतील 15 वर्षांपूर्वीचे रेशन कार्ड, मतदार ओळखपत्र, जन्म दाखला किंवा शाळा सोडल्याचा दाखला यापैकी ग्राह्य पुरावा.",
      "महिलेचा जन्म परराज्यात असल्यास अधिकृत यादीतील पतीचे 15 वर्षांपूर्वीचे रहिवासी/जन्म/शाळा सोडल्याचा पुरावा किंवा अधिवास प्रमाणपत्र.",
      "पिवळे/केशरी रेशन कार्ड असल्यास उत्पन्न प्रमाणपत्राची आवश्यकता नसल्याचे पोर्टलवर नमूद आहे; पांढरे रेशन कार्ड किंवा रेशन कार्ड नसल्यास ₹2.50 लाखांपर्यंतचे उत्पन्न प्रमाणपत्र.",
      "आधार-संलग्न बँक खात्याचा तपशील / पासबुक.",
      "लाभार्थी महिलेचे हमीपत्र आणि फोटो.",
      "नवविवाहितेचे नाव रेशन कार्डवर नसल्यास विवाह प्रमाणपत्रासह पतीचे रेशन कार्ड उत्पन्न पुरावा म्हणून ग्राह्य धरले जाऊ शकते."
    ],
    documentStatus: "verified",
    documentNote: "वरील यादी अधिकृत योजनेच्या Required Documents पानावरून संक्षेपित केली आहे. काही पर्यायी पुरावे व विशेष प्रकरणांचे नियम पोर्टलवर तपासा. विद्यमान लाभार्थ्यांसाठी e-KYC/पडताळणी सूचना वेगळ्या लागू होऊ शकतात.",
    applicationMode: "अधिकृत पोर्टलवर अर्जाची उपलब्धता, लाभार्थी स्थिती आणि e-KYC तपासा. नवीन अर्ज स्वीकारण्याची चालू विंडो सार्वजनिक पानावरून निश्चित होत नसल्यास स्थानिक अंगणवाडी सेविका/महिला व बाल विकास कार्यालयाकडे खात्री करा.",
    statusNote: "पोर्टल / e-KYC तपासा — नवीन अर्जाची विंडो स्वतंत्रपणे निश्चित करा.",
    applyLabel: "अधिकृत योजना पोर्टल उघडा",
    applyUrl: "https://ladakibahin.maharashtra.gov.in/",
    officialUrl: "https://ladakibahin.maharashtra.gov.in/required_documents",
    sources: [
      { label: "अधिकृत योजना पोर्टल व पात्रता", url: "https://ladakibahin.maharashtra.gov.in/" },
      { label: "अधिकृत आवश्यक कागदपत्रे", url: "https://ladakibahin.maharashtra.gov.in/required_documents" },
      { label: "e-KYC संदर्भातील शासन परिपत्रक", url: "https://gr.maharashtra.gov.in/gr/202509181610134730/mr" }
    ],
    tags: ["महिला", "monthly assistance", "DBT", "लाडकी बहीण", "women"]
  },
  {
    slug: "lek-ladki-yojana",
    name: "लेक लाडकी योजना",
    category: "Women & Girls",
    audience: "पिवळे / केशरी रेशन कार्ड असलेल्या पात्र कुटुंबातील मुली",
    department: "महिला व बाल विकास विभाग, महाराष्ट्र",
    schemeLevel: "Maharashtra State",
    benefit: "टप्प्यांनुसार एकूण ₹1,01,000: जन्मानंतर ₹5,000, इयत्ता 1ली ₹6,000, इयत्ता 6वी ₹7,000, इयत्ता 11वी ₹8,000 आणि 18 वर्षे पूर्ण झाल्यावर ₹75,000.",
    eligibility: [
      "मुलीचा जन्म 1 एप्रिल 2023 रोजी किंवा त्यानंतर झालेला असावा.",
      "कुटुंब महाराष्ट्र राज्याचे रहिवासी असावे.",
      "पिवळे किंवा केशरी शिधापत्रिका असलेल्या कुटुंबातील एक किंवा दोन मुलींना योजना लागू; एक मुलगा व एक मुलगी असल्यास मुलीला लागू.",
      "कुटुंबाचे वार्षिक उत्पन्न ₹1 लाखांपेक्षा जास्त नसावे.",
      "पहिल्या अपत्याच्या तिसऱ्या हप्त्यासाठी आणि दुसऱ्या अपत्याच्या दुसऱ्या हप्त्यासाठी कुटुंब नियोजन शस्त्रक्रिया प्रमाणपत्राची अट आहे; जुळ्या मुली/इतर जन्मक्रमाच्या अटी GR प्रमाणे तपासा.",
      "लाभार्थीचे बँक खाते महाराष्ट्र राज्यात असणे आवश्यक."
    ],
    documents: [
      "लाभार्थी मुलीचा जन्म दाखला.",
      "तहसीलदार / सक्षम अधिकाऱ्याचा कुटुंबाचे वार्षिक उत्पन्न ₹1 लाखांपेक्षा जास्त नसल्याचा दाखला.",
      "लाभार्थी मुलीचे आधार कार्ड (प्रथम लाभावेळी ही अट शिथिल असल्याचे GR मध्ये नमूद).",
      "पालकांचे आधार कार्ड.",
      "बँक पासबुकच्या पहिल्या पानाची प्रत.",
      "पिवळे किंवा केशरी रेशन कार्डाची साक्षांकित प्रत.",
      "18 वर्षे पूर्ण झाल्यानंतर अंतिम लाभासाठी मतदार यादीतील नावाचा पुरावा.",
      "संबंधित टप्प्यावर शिक्षण घेत असल्याचा शाळेचा बोनाफाईड दाखला.",
      "GR मध्ये नमूद केलेल्या जन्मक्रमासाठी कुटुंब नियोजन शस्त्रक्रिया प्रमाणपत्र.",
      "अंतिम लाभासाठी लाभार्थी अविवाहित असल्याचे स्वयंघोषणापत्र."
    ],
    documentStatus: "verified",
    documentNote: "ही checklist 30 ऑक्टोबर 2023 च्या महिला व बाल विकास विभागाच्या GR मधील अटी व परिशिष्टावर आधारित आहे. अर्ज कोणत्या हप्त्यासाठी आहे त्यानुसार कागदपत्रे बदलतात.",
    applicationMode: "मुलीच्या जन्माची स्थानिक स्वराज्य संस्थेत नोंदणी केल्यानंतर विहित अर्ज संबंधित क्षेत्रातील अंगणवाडी सेविकेकडे आवश्यक कागदपत्रांसह सादर करायचा आहे.",
    statusNote: "अंगणवाडी सेविकेमार्फत / स्थानिक WCD कार्यालयात अर्ज प्रक्रिया तपासा.",
    applyLabel: "अधिकृत शासन निर्णय व अर्ज प्रक्रिया",
    applyUrl: "https://gr.maharashtra.gov.in/gr/202310301153280030/mr",
    officialUrl: "https://gr.maharashtra.gov.in/gr/202310301153280030/mr",
    sources: [
      { label: "लेक लाडकी योजना शासन निर्णय — पात्रता", url: "https://gr.maharashtra.gov.in/gr/202310301153280030/mr" },
      { label: "GR मधील अर्ज व कागदपत्रांचे परिशिष्ट", url: "https://gr.maharashtra.gov.in/gr/202310301153280030/mr#page=10" },
      { label: "महाराष्ट्र शासन — योजनेचा परिचय", url: "https://maharashtra.gov.in/Upload/PDF/10_10_2023_Cabinet_Decisions_Meeting_No_49.pdf" }
    ],
    tags: ["मुली", "girl child", "शिक्षण", "ration card", "₹101000"]
  },
  {
    slug: "pradhan-mantri-matru-vandana-yojana",
    name: "प्रधानमंत्री मातृ वंदना योजना (PMMVY 2.0)",
    category: "Children & Mothers",
    audience: "पात्र गर्भवती व स्तनदा माता",
    department: "महिला व बाल विकास विभाग / ICDS, महाराष्ट्र; केंद्र पुरस्कृत योजना",
    schemeLevel: "Joint scheme",
    benefit: "पात्र पहिल्या अपत्यासाठी दोन हप्त्यांत ₹5,000. दुसरे अपत्य मुलगी असल्यास तिच्या जन्मानंतर प्राथमिक लसीकरण पूर्ण झाल्यावर ₹6,000 एकरकमी DBT.",
    eligibility: [
      "पात्रतेसाठी किमान एका अधिकृत गटात येणे आवश्यक: कुटुंबाचे निव्वळ वार्षिक उत्पन्न ₹8 लाखांपेक्षा कमी, SC/ST, 40% किंवा अधिक दिव्यांग, BPL रेशन कार्ड इत्यादी अधिकृत गट.",
      "पहिल्या अपत्यासाठी गर्भवती / स्तनदा माता; दुसऱ्या अपत्यासाठी मुलगी असल्यास विशेष लाभ.",
      "हप्त्यांसाठी गर्भधारणा नोंदणी, ANC तपासणी, जन्मनोंदणी व आवश्यक लसीकरणाची अट लागू."
    ],
    documents: [
      "लाभार्थीचे आधार कार्ड किंवा आधार नोंदणी EID आणि अधिकृत पात्रता गटाचा पुरावा.",
      "माता आणि बाल संरक्षण (MCP/RCHI) कार्ड — LMP तारीख, गर्भधारणा नोंदणी आणि ANC तपासण्यांच्या नोंदींसह.",
      "लाभार्थीच्या स्वतःच्या बँक / पोस्ट ऑफिस खात्याच्या पासबुकची प्रत.",
      "बाळाचा जन्म नोंदणी दाखला.",
      "दुसऱ्या अपत्यासाठी मुलगी असल्यास प्राथमिक लसीकरण तपशील.",
      "पात्रता गटानुसार उत्पन्न / जात / BPL / दिव्यांगत्वाचा पुरावा."
    ],
    documentStatus: "verified",
    documentNote: "योजनेच्या पात्रता गटांपैकी किमान एक गटाचा पुरावा आवश्यक. अपवाद व हप्त्यांची वेळमर्यादा अधिकृत Citizen Login किंवा स्थानिक ASHA/ANM/अंगणवाडी सेविकेकडून तपासा.",
    applicationMode: "PMMVY Citizen Login द्वारे किंवा आरोग्य सेवक/सेविका, ASHA व अंगणवाडी सेविकेमार्फत ऑनलाइन अर्ज.",
    statusNote: "ऑनलाइन Citizen Login उपलब्ध; पात्रता व वेळमर्यादा तपासा.",
    applyLabel: "PMMVY वर अर्ज / Citizen Login",
    applyUrl: "https://pmmvy.wcd.gov.in/",
    officialUrl: "https://nhm.maharashtra.gov.in/scheme/प्रधानमंत्री-मातृ-वंदना/",
    sources: [
      { label: "NHM Maharashtra — पात्रता व कागदपत्रे", url: "https://nhm.maharashtra.gov.in/scheme/प्रधानमंत्री-मातृ-वंदना/" },
      { label: "महाराष्ट्र WCD GR — PMMVY 2.0", url: "https://gr.maharashtra.gov.in/gr/202511071449265330/mr" },
      { label: "PMMVY Citizen Portal", url: "https://pmmvy.wcd.gov.in/" }
    ],
    tags: ["गर्भवती माता", "maternity", "मुलगी", "DBT"]
  },
  {
    slug: "krantijyoti-savitribai-phule-bal-sangopan-yojana",
    name: "क्रांतिज्योती सावित्रीबाई फुले बालसंगोपन योजना",
    category: "Children & Mothers",
    audience: "अनाथ, एक पालक असलेली किंवा संकटग्रस्त बालके",
    department: "महिला व बाल विकास विभाग, महाराष्ट्र",
    schemeLevel: "Maharashtra State",
    benefit: "अधिकृत विभागीय माहितीमध्ये पात्र बालकासाठी दरमहा ₹2,250 परिपोषण अनुदान नमूद आहे.",
    eligibility: [
      "अनाथ किंवा पालकांचा पत्ता लागत नसलेली व दत्तक देणे शक्य नसलेली बालके.",
      "एका पालकाचा मृत्यू, घटस्फोट, विभक्तीकरण, परित्याग, अविवाहित मातृत्व, गंभीर आजार किंवा पालक रुग्णालयात असणे अशा कारणांनी एक पालक असलेली बालके.",
      "कौटुंबिक संकट / न्यायालयीन वाद / इतर अधिकृत मार्गदर्शक सूचनांतील परिस्थितींमध्ये बाधित बालके.",
      "अंतिम पात्रता व वयोगट जिल्हा बाल संरक्षण यंत्रणेच्या मार्गदर्शक सूचनांनुसार निश्चित होतो."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "उपलब्ध सार्वजनिक योजना-सारांशात संपूर्ण अर्ज checklist दिलेली नाही. मृत्यू/घटस्फोट/परित्याग/आजार/पालक रुग्णालयात असणे इत्यादी प्रकरणानुसार पुरावे वेगळे असू शकतात; म्हणून अंदाजे यादी देत नाही. जिल्हा बाल संरक्षण कक्ष / महिला व बाल विकास कार्यालयाकडून चालू नमुना घ्या.",
    applicationMode: "जिल्हा महिला व बाल विकास कार्यालय / जिल्हा बाल संरक्षण कक्ष (DCPU) यांच्याकडे स्थानिक प्रक्रियेची खात्री करून अर्ज करा.",
    statusNote: "जिल्हास्तरीय पडताळणी / ऑफलाइन प्रक्रिया.",
    applyLabel: "महिला व बाल विकास विभाग",
    applyUrl: "https://womenchild.maharashtra.gov.in/",
    officialUrl: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202305301635125530.pdf",
    sources: [
      { label: "महाराष्ट्र शासन — पात्र लाभार्थी व ₹2,250 लाभ", url: "https://maharashtra.gov.in/Site/Upload/Pdf/Women-Child-Development-Department.pdf" },
      { label: "सुधारित मार्गदर्शक सूचना GR", url: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202305301635125530.pdf" }
    ],
    tags: ["बालसंगोपन", "अनाथ", "single parent", "child welfare"]
  },
  {
    slug: "mahila-shetkari-certificate",
    name: "महिला शेतकरी ओळख / प्रमाणपत्र — महिला शेतकरी सक्षमीकरण कायदा 2026",
    category: "Women & Girls",
    audience: "शेती व शेतीपूरक काम करणाऱ्या 18 वर्षांवरील महिला",
    department: "कृषी विभाग, महाराष्ट्र",
    schemeLevel: "Maharashtra State",
    benefit: "महिला शेतकरी म्हणून अधिकृत ओळख व प्रमाणपत्र. या प्रमाणपत्रामुळे कर्ज, पीक विमा, अनुदान व प्रशिक्षण योजनांमध्ये पात्रता सिद्ध करण्यास मदत होते; प्रत्येक अनुदानाचा लाभ स्वतंत्र योजनेच्या अटींवर अवलंबून असतो.",
    eligibility: [
      "वय किमान 18 वर्षे.",
      "महाराष्ट्राची कायम रहिवासी व अधिवास पुरावा.",
      "किमान एका हंगामासाठी शेती किंवा मान्यताप्राप्त शेतीपूरक कामात प्रत्यक्ष सहभाग.",
      "जमीन महिलेच्या नावावर असणे अनिवार्य नाही; भाडेकरू, बटाईदार, शेतमजूर व इतर मान्यताप्राप्त कामे समाविष्ट आहेत."
    ],
    documents: [
      "आधार कार्ड व सक्रिय मोबाईल क्रमांक.",
      "अधिवास / रहिवासी पुरावा — अधिकृत पात्रता पानावर रेशन कार्ड, मतदार ओळखपत्र किंवा utility bill नमूद आहे.",
      "कुटुंबातील Farmer ID उपलब्ध असल्यास 11-अंकी Farmer ID पडताळणीसाठी.",
      "अर्जातील शेती/शेतीपूरक कामाचा तपशील आणि ग्रामपंचायत / ग्रामसभा प्रक्रियेसाठी आवश्यक माहिती."
    ],
    documentStatus: "partial",
    documentNote: "पोर्टलवरील अर्जात Aadhaar आणि Farmer ID पडताळणीची पावले आहेत. प्रमाणपत्रासाठी जमीनमालकी अट नाही. ग्रामसभा / नगरपंचायत ठरावाची पुढील प्रक्रिया लागू होऊ शकते.",
    applicationMode: "अधिकृत Mahakrushi पोर्टलवर अर्ज; ग्रामसभा / नगरपंचायत पडताळणी व ठरावानंतर प्रमाणपत्र प्रक्रिया.",
    statusNote: "ऑनलाइन अर्ज पोर्टल उपलब्ध.",
    applyLabel: "महिला शेतकरी प्रमाणपत्रासाठी अर्ज",
    applyUrl: "https://mahakrushi.maharashtra.gov.in/mahila-shetkari-service/apply/",
    officialUrl: "https://mahakrushi.maharashtra.gov.in/mahila-shetkari-service/",
    sources: [
      { label: "कृषी विभाग — महिला शेतकरी पोर्टल", url: "https://mahakrushi.maharashtra.gov.in/mahila-shetkari-service/" },
      { label: "पात्रता व कागदपत्रे", url: "https://mahakrushi.maharashtra.gov.in/mahila-shetkari-service/eligibility/" },
      { label: "अर्ज", url: "https://mahakrushi.maharashtra.gov.in/mahila-shetkari-service/apply/" },
      { label: "अधिनियम व माहिती पुस्तिका", url: "https://mahakrushi.maharashtra.gov.in/mahila-shetkari-service/resources/" }
    ],
    tags: ["महिला शेतकरी", "farmers", "2026 act", "certificate"]
  },
  {
    slug: "chief-minister-vayoshree-yojana",
    name: "मुख्यमंत्री वयोश्री योजना",
    category: "Senior Citizens",
    audience: "65 वर्षे व त्यावरील ज्येष्ठ नागरिक",
    department: "सामाजिक न्याय व विशेष सहाय्य विभाग, महाराष्ट्र",
    schemeLevel: "Maharashtra State",
    benefit: "पात्र ज्येष्ठ नागरिकांना सहाय्यक साधने / उपकरणे किंवा मानसिक आरोग्य, योग इत्यादींसाठी एकवेळ ₹3,000 DBT सहाय्य.",
    eligibility: [
      "महाराष्ट्रातील ज्येष्ठ नागरिक; अधिकृत योजनेच्या अटींनुसार 65 वर्षे किंवा त्याहून अधिक वय.",
      "कौटुंबिक वार्षिक उत्पन्न ₹2 लाखांच्या आत.",
      "मागील 3 वर्षांत त्याच प्रकारची साधने/उपकरणे सरकारी स्रोताकडून मोफत घेतलेली नसावीत.",
      "आधार कार्ड आवश्यक."
    ],
    documents: [
      "आधार कार्ड किंवा मतदान ओळखपत्र.",
      "राष्ट्रीयकृत बँकेच्या पासबुकची प्रत.",
      "पासपोर्ट आकाराचे 2 फोटो.",
      "स्वयंघोषणापत्र.",
      "BPL / NSAP / पेन्शन किंवा पात्रता सिद्ध करणारे इतर सरकारी कागदपत्र, लागू असल्यास."
    ],
    documentStatus: "verified",
    documentNote: "समाज कल्याण विभागाच्या योजनेच्या पानावर ही कागदपत्रे व ₹3,000 मदत नमूद आहे. अर्जाची प्रत्यक्ष उपलब्धता आणि जिल्हास्तरीय सूचना पोर्टलवर तपासा.",
    applicationMode: "संबंधित जिल्ह्याच्या सहाय्यक आयुक्त, समाज कल्याण कार्यालयाकडे अर्ज; अधिकृत वयोश्री पोर्टलवर सूचना तपासा.",
    statusNote: "जिल्हा कार्यालय / अधिकृत पोर्टलवर चालू अर्ज सूचना तपासा.",
    applyLabel: "मुख्यमंत्री वयोश्री पोर्टल",
    applyUrl: "https://cmvayoshree.mahait.org/",
    officialUrl: "https://sjsa.maharashtra.gov.in/en/scheme/chief-minister-vayoshree-scheme/",
    sources: [
      { label: "सामाजिक न्याय विभाग — पात्रता व लाभ", url: "https://sjsa.maharashtra.gov.in/en/scheme/chief-minister-vayoshree-scheme/" },
      { label: "कागदपत्रे व अर्ज पद्धत (मराठी)", url: "https://socialwelfare.maharashtra.gov.in/scheme/मुख्यमंत्री-वयोश्री-योजना/" },
      { label: "वयोश्री पोर्टल", url: "https://cmvayoshree.mahait.org/" }
    ],
    tags: ["ज्येष्ठ नागरिक", "senior citizens", "₹3000", "65+"]
  },
  {
    slug: "shravanbal-seva-rajya-nivruttivetan-yojana",
    name: "श्रावणबाळ सेवा राज्य निवृत्तीवेतन योजना",
    category: "Senior Citizens",
    audience: "65 वर्षांवरील कमी उत्पन्न / BPL ज्येष्ठ नागरिक",
    department: "सामाजिक न्याय व विशेष सहाय्य विभाग, महाराष्ट्र",
    schemeLevel: "Maharashtra State",
    benefit: "अधिकृत विभागीय माहितीनुसार पात्र लाभार्थ्याला दरमहा ₹1,500 पेन्शन.",
    eligibility: [
      "वय 65 वर्षे किंवा त्यापेक्षा जास्त.",
      "BPL यादीत नाव असणे किंवा वार्षिक उत्पन्न ₹21,000 पेक्षा कमी असणे."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "विभागाच्या सार्वजनिक सारांशात संपूर्ण कागदपत्रांची यादी दिलेली नाही. वय, BPL/उत्पन्न व बँक तपशीलांसाठी चालू अधिकृत फॉर्म / तहसील कार्यालयाची checklist घ्या.",
    applicationMode: "जिल्हाधिकारी / तहसीलदार कार्यालय, संजय गांधी निराधार शाखा किंवा तलाठी कार्यालयात अर्ज. SAS पोर्टलवरही माहिती तपासा.",
    statusNote: "ऑफलाइन अर्ज प्रक्रिया; स्थानिक कार्यालयात कागदपत्रांची खात्री करा.",
    applyLabel: "विशेष सहाय्य योजना पोर्टल",
    applyUrl: "https://sas.mahait.org/",
    officialUrl: "https://sjsa.maharashtra.gov.in/en/scheme/shravan-bal-rajya-nivruttivetan-yojana/",
    sources: [
      { label: "सामाजिक न्याय विभाग — पात्रता व लाभ", url: "https://sjsa.maharashtra.gov.in/en/scheme/shravan-bal-rajya-nivruttivetan-yojana/" },
      { label: "विशेष सहाय्य पोर्टल", url: "https://sas.mahait.org/" }
    ],
    tags: ["वृद्धापकाळ पेन्शन", "senior pension", "₹1500", "65+"]
  },
  {
    slug: "sanjay-gandhi-niradhar-yojana",
    name: "संजय गांधी निराधार अनुदान योजना",
    category: "Disability & Social Security",
    audience: "निराधार, विधवा, दिव्यांग, अनाथ, गंभीर आजारग्रस्त व इतर पात्र व्यक्ती",
    department: "सामाजिक न्याय व विशेष सहाय्य विभाग, महाराष्ट्र",
    schemeLevel: "Maharashtra State",
    benefit: "अधिकृत विभागीय पानानुसार पात्र लाभार्थ्यांना दरमहा ₹1,500 आर्थिक सहाय्य.",
    eligibility: [
      "18 ते 65 वयोगटातील निराधार पुरुष / महिला.",
      "अनाथ मुले, सर्व प्रवर्गातील दिव्यांग, गंभीर आजारामुळे स्वतःचा उदरनिर्वाह न करू शकणारे, निराधार विधवा, घटस्फोट प्रक्रियेत असलेल्या / पोटगी न मिळणाऱ्या महिला, अत्याचारग्रस्त महिला, तृतीयपंथी, देवदासी, 35 वर्षांवरील अविवाहित महिला, कारावास भोगणाऱ्या व्यक्तींच्या पत्नी आणि sickle-cell रुग्ण यांसारखे अधिकृत गट.",
      "BPL यादीत नाव किंवा कुटुंबाचे वार्षिक उत्पन्न ₹21,000 पर्यंत."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "प्रत्येक लाभार्थी प्रकारासाठी पुरावा वेगळा असू शकतो. विभागाच्या सार्वजनिक सारांशात पूर्ण checklist नाही; तलाठी / तहसील कार्यालयातील चालू अर्ज नमुन्यानुसार कागदपत्रे घ्या.",
    applicationMode: "जिल्हाधिकारी / तहसीलदार कार्यालय, संजय गांधी निराधार अनुदान शाखा किंवा तलाठी कार्यालय.",
    statusNote: "ऑफलाइन अर्ज; लाभार्थी प्रकारानुसार स्थानिक पडताळणी.",
    applyLabel: "विशेष सहाय्य योजना पोर्टल",
    applyUrl: "https://sas.mahait.org/",
    officialUrl: "https://sjsa.maharashtra.gov.in/en/scheme/sanjay-gandhi-niradhar-anudan-yojana/",
    sources: [
      { label: "सामाजिक न्याय विभाग — पात्र लाभार्थी व लाभ", url: "https://sjsa.maharashtra.gov.in/en/scheme/sanjay-gandhi-niradhar-anudan-yojana/" },
      { label: "विशेष सहाय्य पोर्टल", url: "https://sas.mahait.org/" }
    ],
    tags: ["विधवा", "दिव्यांग", "निराधार", "social security", "₹1500"]
  },
  {
    slug: "indira-gandhi-national-disability-pension",
    name: "इंदिरा गांधी राष्ट्रीय दिव्यांग पेन्शन योजना",
    category: "Disability & Social Security",
    audience: "18 ते 79 वर्षे वयोगटातील पात्र दिव्यांग व्यक्ती",
    department: "केंद्र सरकार — NSAP; महाराष्ट्रातील राज्य सहाय्याशी एकत्रित",
    schemeLevel: "Joint scheme",
    benefit: "सामाजिक न्याय विभागाच्या माहितीनुसार केंद्राकडून ₹300 व राज्य संजय गांधी निराधार योजनेतून ₹1,200 मिळून एकूण ₹1,500 प्रति महिना.",
    eligibility: [
      "वय 18 ते 79 वर्षे.",
      "दिव्यांगत्व व इतर NSAP पात्रता अटी पूर्ण असणे आवश्यक.",
      "अंतिम BPL / सामाजिक सुरक्षा पात्रता NSAP व जिल्हा कार्यालयाकडून तपासली जाते."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "सार्वजनिक योजनेच्या सारांशात पूर्ण दस्तऐवज सूची नाही. दिव्यांगत्व प्रमाणपत्र / UDID, वय, BPL व बँक तपशीलांसाठी स्थानिक कार्यालयाकडून अद्ययावत सूची घ्या.",
    applicationMode: "Collector / Tehsildar / Talathi येथील संजय गांधी निराधार शाखेत अर्ज; NSAP पोर्टलवर माहिती.",
    statusNote: "स्थानिक सामाजिक सहाय्य कार्यालयातून अर्ज प्रक्रिया.",
    applyLabel: "NSAP अधिकृत पोर्टल",
    applyUrl: "https://nsap.nic.in/",
    officialUrl: "https://sjsa.maharashtra.gov.in/en/scheme/indira-gandhi-national-disability-pension-scheme/",
    sources: [
      { label: "महाराष्ट्र सामाजिक न्याय विभाग", url: "https://sjsa.maharashtra.gov.in/en/scheme/indira-gandhi-national-disability-pension-scheme/" },
      { label: "NSAP पोर्टल", url: "https://nsap.nic.in/" }
    ],
    tags: ["दिव्यांग पेन्शन", "disability pension", "NSAP"]
  },
  {
    slug: "post-matric-scholarship-sc",
    name: "Government of India Post-Matric Scholarship — SC / नवबौद्ध",
    category: "Students & Scholarships",
    audience: "महाराष्ट्रातील SC / नवबौद्ध विद्यार्थी, 10वी नंतरचे शिक्षण",
    department: "सामाजिक न्याय व विशेष सहाय्य विभाग",
    schemeLevel: "Joint scheme",
    benefit: "पात्र विद्यार्थ्यांसाठी मान्यताप्राप्त शिक्षण शुल्क, परीक्षा शुल्क व देखभाल भत्ता. भत्ता कोर्स गट आणि Day Scholar / Hosteller नुसार बदलतो.",
    eligibility: [
      "विद्यार्थी SC किंवा नवबौद्ध प्रवर्गातील असावा.",
      "महाराष्ट्राचा रहिवासी असावा.",
      "कुटुंबाचे वार्षिक उत्पन्न ₹2.50 लाखांपर्यंत.",
      "SSC / समकक्ष परीक्षा उत्तीर्ण करून मॅट्रिकनंतरचे शिक्षण घेत असावा."
    ],
    documents: [
      "तहसीलदार / सक्षम प्राधिकरणाचे उत्पन्न प्रमाणपत्र.",
      "जात प्रमाणपत्र.",
      "मागील परीक्षेची गुणपत्रिका.",
      "SSC / HSC गुणपत्रिका.",
      "वडिलांचे मृत्यू प्रमाणपत्र, लागू असल्यास.",
      "Gap Certificate व Self Declaration, लागू असल्यास.",
      "Hostel Certificate, लागू असल्यास.",
      "विवाहित विद्यार्थिनी असल्यास पतीचे उत्पन्न प्रमाणपत्र, लागू असल्यास."
    ],
    documentStatus: "verified",
    documentNote: "MahaDBT SchemeData वरील दस्तऐवज सूची संक्षेपित. कोर्स, hostel आणि renewal नुसार अतिरिक्त पुरावे मागितले जाऊ शकतात.",
    applicationMode: "शैक्षणिक वर्ष 2026-27 साठी MahaDBT 2.0 पोर्टल वापरा; profile पूर्ण करून पात्र योजना निवडा.",
    statusNote: "AY 2026-27 Fresh / Renewal अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51ACE99921E698B1EE85995B38445F14746E1B0DD7E66FFF88B",
    sources: [
      { label: "अधिकृत MahaDBT SchemeData", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51ACE99921E698B1EE85995B38445F14746E1B0DD7E66FFF88B" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["SC", "नवबौद्ध", "post matric", "scholarship"]
  },
  {
    slug: "post-matric-freeship-sc",
    name: "Post-Matric Tuition Fee & Examination Fee Freeship — SC",
    category: "Students & Scholarships",
    audience: "महाराष्ट्रातील SC / नवबौद्ध विद्यार्थी, पालक उत्पन्न ₹2.50 लाखांपेक्षा जास्त",
    department: "सामाजिक न्याय व विशेष सहाय्य विभाग",
    schemeLevel: "Maharashtra State",
    benefit: "पात्र post-matric अभ्यासक्रमांसाठी संस्थेला देय असलेले मंजूर Tuition Fees, Exam Fees व इतर अनिवार्य शुल्क परतफेड.",
    eligibility: [
      "SC / नवबौद्ध विद्यार्थी.",
      "महाराष्ट्र रहिवासी आणि SSC / समकक्ष उत्तीर्ण.",
      "पालक / पालकप्रतिनिधीचे वार्षिक उत्पन्न ₹2.50 लाखांपेक्षा जास्त.",
      "संस्था महाराष्ट्रात स्थित व शासन मान्यताप्राप्त असावी.",
      "व्यावसायिक अभ्यासक्रमांसाठी CAP प्रवेशाची अट लागू."
    ],
    documents: [
      "तहसीलदाराचे उत्पन्न प्रमाणपत्र.",
      "जात प्रमाणपत्र.",
      "जात वैधता प्रमाणपत्र.",
      "मागील परीक्षेची गुणपत्रिका.",
      "SSC / HSC गुणपत्रिका.",
      "वडिलांचे मृत्यू प्रमाणपत्र, लागू असल्यास.",
      "Hostel Certificate, लागू असल्यास.",
      "CAP Round allotment letter, व्यावसायिक अभ्यासक्रमासाठी लागू असल्यास."
    ],
    documentStatus: "verified",
    documentNote: "MahaDBT SchemeData मध्ये दिलेल्या सूचीचा सारांश. कोर्स आणि संस्थेनुसार अतिरिक्त कागदपत्रे मागितली जाऊ शकतात.",
    applicationMode: "MahaDBT 2.0 वर Fresh / Renewal application; course व CAP तपशील योग्य भरा.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AE0CB048159E784170A4F3BD768B3A64E4772B0EF7B9990B2",
    sources: [
      { label: "अधिकृत MahaDBT Freeship माहिती", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AE0CB048159E784170A4F3BD768B3A64E4772B0EF7B9990B2" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["SC", "freeship", "tuition fee", "exam fee"]
  },
  {
    slug: "post-matric-scholarship-st",
    name: "Post-Matric Scholarship — Scheduled Tribe (ST)",
    category: "Students & Scholarships",
    audience: "महाराष्ट्रातील ST विद्यार्थी, 10वी नंतरचे शिक्षण",
    department: "आदिवासी विकास विभाग",
    schemeLevel: "Joint scheme",
    benefit: "कोर्स गटानुसार Hosteller ₹380–₹1,200 व Day Scholar ₹230–₹550 प्रतिमहिना देखभाल भत्ता; काही अतिरिक्त allowances देखील नियमांनुसार.",
    eligibility: [
      "विद्यार्थी ST प्रवर्गातील असावा.",
      "कुटुंबाचे वार्षिक उत्पन्न ₹2.50 लाखांपर्यंत.",
      "किमान 10वी उत्तीर्ण.",
      "आधीच्या वर्षाची परीक्षा उत्तीर्ण करून renewal अटी पूर्ण करणे आवश्यक."
    ],
    documents: [
      "जात प्रमाणपत्र.",
      "उत्पन्न प्रमाणपत्र.",
      "मागील वर्षाची गुणपत्रिका.",
      "व्यावसायिक अभ्यासक्रम निवडल्यास जात वैधता प्रमाणपत्र अनिवार्य."
    ],
    documentStatus: "verified",
    documentNote: "ही checklist MahaDBT SchemeData मधील Tribal Development Department च्या योजनेवर आधारित आहे.",
    applicationMode: "शैक्षणिक वर्ष 2026-27 Fresh / Renewal अर्ज MahaDBT 2.0 वर.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A668ED132B54E2162E54C475F826D85C79DA948301E5F7772",
    sources: [
      { label: "MahaDBT — ST Post-Matric Scholarship", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A668ED132B54E2162E54C475F826D85C79DA948301E5F7772" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["ST", "आदिवासी", "post matric", "scholarship"]
  },
  {
    slug: "st-tuition-fee-exam-fee-freeship",
    name: "Tuition Fee & Exam Fee Freeship — ST",
    category: "Students & Scholarships",
    audience: "₹2.50 लाखांपेक्षा जास्त वार्षिक उत्पन्न असलेले पात्र ST विद्यार्थी",
    department: "आदिवासी विकास विभाग",
    schemeLevel: "Maharashtra State",
    benefit: "मंजूर कॉलेज fee structure नुसार पात्र ST विद्यार्थ्यांचे Tuition Fee आणि Exam Fee परतफेड.",
    eligibility: [
      "ST प्रवर्ग.",
      "कुटुंबाचे वार्षिक उत्पन्न ₹2.50 लाखांपेक्षा जास्त.",
      "मागील वर्षाची परीक्षा उत्तीर्ण असणे आवश्यक; failure असल्यास त्या वर्षाचा लाभ मिळत नाही."
    ],
    documents: [
      "जात प्रमाणपत्र.",
      "मागील वर्षाची गुणपत्रिका.",
      "जात वैधता प्रमाणपत्र."
    ],
    documentStatus: "verified",
    documentNote: "अधिकृत MahaDBT SchemeData वर दिलेल्या तीन मुख्य कागदपत्रांची यादी. संस्थेनुसार अतिरिक्त प्रवेश / fee माहिती लागू शकते.",
    applicationMode: "MahaDBT 2.0 वर 2026-27 चा अर्ज.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AE7C10C1B9446574716EB93196C4CB29808753F77C61BEF29",
    sources: [
      { label: "MahaDBT — ST Freeship", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AE7C10C1B9446574716EB93196C4CB29808753F77C61BEF29" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["ST", "freeship", "tuition fee", "exam fee"]
  },
  {
    slug: "rajarshi-shahu-sc-merit-scholarship-11-12",
    name: "राजर्षी छत्रपती शाहू महाराज गुणवत्ता शिष्यवृत्ती — SC 11वी / 12वी",
    category: "Students & Scholarships",
    audience: "10वीत 75% किंवा अधिक गुण मिळवून 11वीत प्रवेश घेतलेले SC विद्यार्थी",
    department: "सामाजिक न्याय व विशेष सहाय्य विभाग",
    schemeLevel: "Maharashtra State",
    benefit: "11वी व 12वीसाठी दरमहा ₹300, वर्षातील 10 महिने; दोन वर्षांसाठी शिष्यवृत्ती. GOI Scholarship / Freeship सोबतही लागू असल्याचे SchemeData नमूद करते.",
    eligibility: [
      "विद्यार्थी SC प्रवर्गातील व महाराष्ट्राचा रहिवासी.",
      "10वीत किमान 75% गुण.",
      "11वी किंवा 12वीमध्ये शिक्षण सुरू.",
      "उत्पन्न मर्यादा नाही."
    ],
    documents: [
      "जात प्रमाणपत्र.",
      "10वी गुणपत्रिका.",
      "Transfer Certificate / Leaving Certificate.",
      "11वी प्रवेश पावती."
    ],
    documentStatus: "verified",
    documentNote: "अधिकृत MahaDBT SchemeData मधील कागदपत्रांची यादी.",
    applicationMode: "MahaDBT 2.0 वर Fresh / Renewal application.",
    statusNote: "AY 2026-27 साठी MahaDBT 2.0 तपासा.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51ADF0B5B3136AAAD4C06BEFD7079D45EBAADC7F5BA9DCAA1F3",
    sources: [
      { label: "MahaDBT — राजर्षी शाहू महाराज Merit Scholarship", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51ADF0B5B3136AAAD4C06BEFD7079D45EBAADC7F5BA9DCAA1F3" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["SC", "11वी", "12वी", "merit", "₹300"]
  },
  {
    slug: "rajarshi-shahu-maharaj-shikshan-shulkh-dhe",
    name: "राजर्षी छत्रपती शाहू महाराज शिक्षण शुल्क शिष्यवृत्ती — DHE",
    category: "Students & Scholarships",
    audience: "EBC / EWS विद्यार्थी; उच्च व तंत्र शिक्षण विभागांतर्गत पात्र अभ्यासक्रम",
    department: "उच्च शिक्षण संचालनालय (DHE)",
    schemeLevel: "Maharashtra State",
    benefit: "मान्यताप्राप्त professional व non-professional अभ्यासक्रमांसाठी उत्पन्न, अभ्यासक्रम, संस्था व विद्यार्थ्यांच्या प्रवर्गानुसार शुल्क परतफेड. टक्केवारी scheme table नुसार बदलते.",
    eligibility: [
      "कुटुंबाचे वार्षिक उत्पन्न ₹8 लाखांपर्यंत.",
      "DHE अंतर्गत पात्र Government / aided / partially aided / unaided / permanently unaided कॉलेज किंवा non-agricultural university मधील प्रवेश.",
      "Private University / self-financed private university वगळलेली असल्याचे सार्वजनिक SchemeData नमूद करते.",
      "अंतिम course, admission आणि college eligibility portal वर तपासा."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "सार्वजनिक SchemeData मध्ये पूर्ण document checklist उपलब्ध नव्हती. MahaDBT 2.0 applicant profile व scheme form मध्ये दाखवलेली चालू यादीच अंतिम समजा.",
    applicationMode: "MahaDBT 2.0 वर profile पूर्ण करून DHE विभागातील पात्र योजना निवडा.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AA86467549C6E0CFFDFD61E992C8610ED352EC9DEF886C9CD",
    sources: [
      { label: "MahaDBT — DHE Shikshan Shulkh Scholarship", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AA86467549C6E0CFFDFD61E992C8610ED352EC9DEF886C9CD" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["EBC", "EWS", "DHE", "college fees"]
  },
  {
    slug: "rajarshi-shahu-maharaj-shikshan-shulkh-dte",
    name: "राजर्षी छत्रपती शाहू महाराज शिक्षण शुल्क योजना — DTE Technical",
    category: "Students & Scholarships",
    audience: "EBC / EWS मधील CAP प्रवेश घेतलेले Diploma / Degree / PG Technical विद्यार्थी",
    department: "तंत्र शिक्षण संचालनालय (DTE)",
    schemeLevel: "Maharashtra State",
    benefit: "अधिकृत SchemeData नुसार ₹8 लाखांपर्यंत कौटुंबिक उत्पन्न असलेल्या professional technical course मधील पात्र पुरुष विद्यार्थ्यांना Tuition आणि Exam Fee चे 50%; महिला विद्यार्थ्यांना 100%. DBT दोन हप्त्यांत.",
    eligibility: [
      "भारतीय नागरिक.",
      "कुटुंबाचे वार्षिक उत्पन्न ₹8 लाखांपर्यंत.",
      "EBC / EWS पात्रता आणि CAP द्वारे प्रवेश.",
      "Diploma / Degree / Postgraduate technical किंवा professional अभ्यासक्रम.",
      "अंतिम अभ्यासक्रम व संस्थेची अट चालू GR नुसार तपासा."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "सार्वजनिक DTE SchemeData extract मध्ये संपूर्ण document checklist मिळाली नाही. MahaDBT 2.0 च्या scheme form मधील checklist अंतिम समजा.",
    applicationMode: "MahaDBT 2.0 वर DTE विभागांतर्गत अर्ज; Aadhaar-seeded bank account आवश्यक.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A7F4D327BDEB7125DE0BA4AE1C51180C272281017EBEF6F7C",
    sources: [
      { label: "MahaDBT — DTE Shikshan Shulkh Yojana", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A7F4D327BDEB7125DE0BA4AE1C51180C272281017EBEF6F7C" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["EBC", "EWS", "DTE", "engineering", "diploma"]
  },
  {
    slug: "dr-panjabrao-deshmukh-vasatigruh-nirvah-bhatta-dhe",
    name: "डॉ. पंजाबराव देशमुख वसतिगृह निर्वाह भत्ता योजना — DHE",
    category: "Students & Scholarships",
    audience: "व्यावसायिक / अव्यावसायिक उच्च शिक्षण घेणारे पात्र EBC विद्यार्थी, लहान शेतकरी व नोंदणीकृत कामगारांची मुले",
    department: "उच्च शिक्षण संचालनालय (DHE)",
    schemeLevel: "Maharashtra State",
    benefit: "अभ्यासक्रम व शिक्षणाच्या शहरानुसार अन्न, निवास व निर्वाह भत्ता. DHE SchemeData मधील व्यावसायिक अभ्यासक्रमांसाठी एकूण वार्षिक रक्कम मोठ्या शहरांमध्ये ₹60,000, इतर विभागीय / C वर्ग शहरांत ₹51,000, इतर जिल्ह्यांत ₹43,000 आणि तालुक्यांत ₹38,000 पर्यंत दाखवली आहे.",
    eligibility: [
      "सरकारी / अनुदानित / पात्र महाविद्यालये व non-agricultural university मधील पात्र अभ्यासक्रम.",
      "लहान भूधारक शेतकरी पालक किंवा नोंदणीकृत कामगार पालकांची मुले; तसेच EBC गटासाठी उत्पन्न व जिल्हा कोटा लागू.",
      "EBC उत्पन्न मर्यादा व महिला आरक्षण / merit अटी scheme details नुसार तपासाव्यात.",
      "Hostel / निवास व अभ्यासक्रमाचे नियम लागू."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "DHE SchemeData मध्ये benefit slabs आहेत; संपूर्ण आवश्यक कागदपत्रांची सूची सार्वजनिक extract मध्ये स्पष्ट दिसली नाही. शेतकरी / कामगार प्रमाणपत्र, hostel आणि admission पुरावे यांची अंतिम यादी MahaDBT 2.0 मध्ये तपासा.",
    applicationMode: "MahaDBT 2.0 वर अर्ज; profile मध्ये admission, hostel, residence आणि पालकांची पात्रता माहिती भरावी.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A1FA3AA7E67D54CF402FD88D88C64949C41EC3238C8545A71",
    sources: [
      { label: "MahaDBT — DHE Dr. Panjabrao Deshmukh Bhatta", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A1FA3AA7E67D54CF402FD88D88C64949C41EC3238C8545A71" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["hostel allowance", "EBC", "small farmer", "registered labour"]
  },
  {
    slug: "state-government-open-merit-scholarship",
    name: "State Government Open Merit Scholarship",
    category: "Students & Scholarships",
    audience: "महाराष्ट्रातील Arts / Commerce / Science / Law शाखांतील पदवी विद्यार्थी",
    department: "उच्च शिक्षण संचालनालय (DHE)",
    schemeLevel: "Maharashtra State",
    benefit: "अधिकृत MahaDBT SchemeData वर ₹100 प्रतिमहिना आणि faculty-wise merit selection नमूद आहे.",
    eligibility: [
      "महाराष्ट्र राज्याचा रहिवासी.",
      "12वीत किमान 60% गुण.",
      "Arts, Commerce, Science किंवा Law शाखेतील पदवी अभ्यासक्रम.",
      "महाराष्ट्रातील विद्यार्थ्यांनी महाराष्ट्राबाहेर शिक्षण घेतल्यास या योजनेसाठी पात्र नाहीत, असे SchemeData नमूद करते."
    ],
    documents: [
      "मागील वर्षाची गुणपत्रिका.",
      "अधिवास प्रमाणपत्र.",
      "Bonafide Certificate."
    ],
    documentStatus: "verified",
    documentNote: "MahaDBT सार्वजनिक SchemeData वरील सूची. ही जुनी GR-आधारित योजना आहे; सध्याचा sanctioned amount आणि पात्रता अर्जापूर्वी MahaDBT वर पुन्हा तपासा.",
    applicationMode: "MahaDBT 2.0 वर अर्ज / renewal उपलब्धता तपासा.",
    statusNote: "सध्याचा sanction व अर्ज विंडो MahaDBT वर तपासा.",
    applyLabel: "MahaDBT 2.0",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AED33CA69606C0CC2EF25388FB8EC7046E5E9B1E993657CEB",
    sources: [
      { label: "MahaDBT — State Government Open Merit", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AED33CA69606C0CC2EF25388FB8EC7046E5E9B1E993657CEB" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["open merit", "60 percent", "Arts", "Commerce", "Science", "Law"]
  },
  {
    slug: "minority-scholarship-technical-professional-part1",
    name: "Minority Scholarship — Technical / Professional Courses (Part I, DTE)",
    category: "Students & Scholarships",
    audience: "मुस्लिम, बौद्ध, ख्रिश्चन, शीख, पारशी, जैन व ज्यू अल्पसंख्याक विद्यार्थी",
    department: "अल्पसंख्याक विकास विभाग / DTE",
    schemeLevel: "Maharashtra State",
    benefit: "वार्षिक अभ्यासक्रम शुल्क किंवा ₹50,000, यापैकी कमी रक्कम; Tuition Fee आणि Exam Fee निकषानुसार.",
    eligibility: [
      "भारतीय नागरिक व महाराष्ट्र अधिवासी.",
      "SSC महाराष्ट्रातून उत्तीर्ण.",
      "मान्य Diploma / Graduation / Post-Graduation technical किंवा professional course मध्ये प्रवेश.",
      "CAP / Institute Level प्रवेश अधिकृत अटींनुसार.",
      "कुटुंबाचे वार्षिक उत्पन्न ₹8 लाखांपेक्षा जास्त नसावे.",
      "इतर scholarship / stipend एकाच वेळी घेण्यावर निर्बंध लागू."
    ],
    documents: [
      "SSC (10वी) व पुढील शैक्षणिक प्रमाणपत्रे.",
      "उत्पन्न प्रमाणपत्र किंवा उत्पन्न जाहीर करणारे affidavit.",
      "अल्पसंख्याक समुदायाचा self-declaration / शाळा सोडल्याचा दाखला किंवा अधिकृत पुरावा.",
      "अधिवास प्रमाणपत्र किंवा अधिकृत कायम रहिवास पुरावा.",
      "Renewal साठी मागील परीक्षेची गुणपत्रिका व उत्पन्न घोषणा."
    ],
    documentStatus: "verified",
    documentNote: "ही checklist MahaDBT scheme page आणि त्यावरील scheme document summary वर आधारित आहे.",
    applicationMode: "MahaDBT 2.0 वर Minority Development Department / DTE योजना निवडा.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A2C489D8FEE1DE79D3D179EC97AB141825125A9561892EF10",
    sources: [
      { label: "MahaDBT — Minority Technical Scholarship", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A2C489D8FEE1DE79D3D179EC97AB141825125A9561892EF10" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["minority", "technical", "professional", "₹50000"]
  },
  {
    slug: "state-minority-scholarship-part2-dhe",
    name: "State Minority Scholarship Part II — DHE",
    category: "Students & Scholarships",
    audience: "अल्पसंख्याक समुदायातील Arts / Commerce / Science / Law / Education पदवी व पदव्युत्तर विद्यार्थी",
    department: "अल्पसंख्याक विकास विभाग / DHE",
    schemeLevel: "Maharashtra State",
    benefit: "वार्षिक course fee किंवा ₹5,000, यापैकी कमी रक्कम. Fresh applicants साठी 2,000 चा quota सार्वजनिक SchemeData मध्ये नमूद.",
    eligibility: [
      "अल्पसंख्याक समुदायातील विद्यार्थी.",
      "महाराष्ट्र अधिवासी.",
      "Graduation / Post-Graduation Arts, Commerce, Science, Law किंवा Education अभ्यासक्रम.",
      "कुटुंबाचे वार्षिक उत्पन्न ₹8 लाखांपर्यंत.",
      "महाराष्ट्राबाहेर शिक्षण घेणाऱ्या विद्यार्थ्यांना ही योजना लागू नसल्याचे SchemeData नमूद करते."
    ],
    documents: [
      "मागील वर्षाची गुणपत्रिका.",
      "अधिवास प्रमाणपत्र.",
      "उत्पन्न प्रमाणपत्र.",
      "12वी गुणपत्रिका.",
      "चालू वर्षाची fee receipt.",
      "अल्पसंख्याक समुदायाचे self-declaration.",
      "College Bonafide Certificate."
    ],
    documentStatus: "verified",
    documentNote: "MahaDBT SchemeData मधील सार्वजनिक checklist.",
    applicationMode: "MahaDBT 2.0 वर अर्ज / renewal availability तपासा.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A0D73B666D1DADFB476AD7228CCFCCECE862BCF76CF63E6DB",
    sources: [
      { label: "MahaDBT — Minority Part II (DHE)", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A0D73B666D1DADFB476AD7228CCFCCECE862BCF76CF63E6DB" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["minority", "DHE", "arts", "commerce", "science"]
  },
  {
    slug: "post-matric-scholarship-persons-with-disability",
    name: "Post-Matric Scholarship for Persons with Disability",
    category: "Students & Scholarships",
    audience: "महाराष्ट्र रहिवासी दिव्यांग विद्यार्थी — post-matric शिक्षण",
    department: "सामाजिक न्याय व विशेष सहाय्य विभाग",
    schemeLevel: "Maharashtra State",
    benefit: "Course group व Day Scholar / Hosteller नुसार maintenance allowance; तसेच अनिवार्य Tuition Fee, Exam Fee व इतर पात्र शुल्क समाविष्ट.",
    eligibility: [
      "दिव्यांग विद्यार्थी.",
      "महाराष्ट्र रहिवासी; मान्यताप्राप्त शिक्षण संस्था / कोर्स.",
      "Group, disability व course नुसार नियम, failure आणि renewal अटी लागू.",
      "काम करणाऱ्या full-time employed उमेदवारांसाठी scheme exclusions लागू होऊ शकतात."
    ],
    documents: [
      "मागील परीक्षेची गुणपत्रिका.",
      "अधिवास प्रमाणपत्र.",
      "दिव्यांगत्व प्रमाणपत्र.",
      "Guardian Certificate.",
      "Group A साठी शिक्षणात gap असल्यास Gap Certificate."
    ],
    documentStatus: "verified",
    documentNote: "ही checklist MahaDBT SchemeData मधील माहितीवर आधारित आहे; अभ्यासक्रम व disability group नुसार अतिरिक्त कागदपत्रे लागू शकतात.",
    applicationMode: "MahaDBT 2.0 वर अर्ज; disability व profile माहिती पूर्ण भरा.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51ABCC44582035F06CB9B6B2704869FE16E9E8F561A36261D4D",
    sources: [
      { label: "MahaDBT — Post-Matric Scholarship for Persons with Disability", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51ABCC44582035F06CB9B6B2704869FE16E9E8F561A36261D4D" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["दिव्यांग विद्यार्थी", "disability scholarship", "post matric"]
  },
  {
    slug: "maintenance-allowance-sc-professional-hostel",
    name: "Maintenance Allowance for SC Students in Professional Courses",
    category: "Students & Scholarships",
    audience: "SC विद्यार्थी — professional course व hostel मध्ये राहणारे",
    department: "सामाजिक न्याय व विशेष सहाय्य विभाग",
    schemeLevel: "Maharashtra State",
    benefit: "Hostel आणि course duration नुसार ₹500 ते ₹1,000 प्रतिमहिना (दहा महिन्यांपर्यंत) किंवा पात्र सरकारी वसतिगृह विद्यार्थ्यांसाठी वेगळी रक्कम; पुस्तके, स्टेशनरी, निवास व भोजन सहाय्य.",
    eligibility: [
      "SC विद्यार्थी professional course मध्ये प्रवेशित.",
      "Government of India Post-Matric Scholarship चे scholarship holder.",
      "वार्षिक उत्पन्न ₹2.50 लाखांपर्यंत.",
      "पात्र hostel मध्ये राहणे; government hostel मध्ये जागा न मिळालेल्या उमेदवारांसाठी स्वतंत्र नियम."
    ],
    documents: [
      "जात प्रमाणपत्र.",
      "पालकांचे उत्पन्न प्रमाणपत्र.",
      "कॉलेज प्रवेश पावती.",
      "Government Hostel मध्ये प्रवेश न मिळाल्यास Warden Letter.",
      "GOI Post-Matric Scholarship चा Registration / Application ID."
    ],
    documentStatus: "verified",
    documentNote: "MahaDBT SchemeData मधील scheme-specific checklist.",
    applicationMode: "MahaDBT 2.0 वर Post-Matric Scholarship सोबत संबंधित Maintenance Allowance योजना निवडा.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A178A7905AEC2C82CFA6A7ADA9024B0C242EEB3AA7065D22A",
    sources: [
      { label: "MahaDBT — Maintenance Allowance", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A178A7905AEC2C82CFA6A7ADA9024B0C242EEB3AA7065D22A" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["SC", "hostel", "professional courses", "maintenance allowance"]
  },
  {
    slug: "obc-girls-professional-course-scholarship",
    name: "OBC मुलींसाठी Professional Course Tuition & Exam Fee Scholarship",
    category: "Students & Scholarships",
    audience: "व्यावसायिक अभ्यासक्रमात प्रवेश घेतलेल्या OBC मुली",
    department: "OBC, SEBC, VJNT & SBC Welfare Department",
    schemeLevel: "Maharashtra State",
    benefit: "8 जुलै 2024 च्या GR नुसार पात्र OBC मुलींना सरकारी / aided / non-government / unaided संस्थांतील professional courses साठी 100% Tuition Fee आणि Exam Fee reimbursement; maintenance allowance course group नुसार.",
    eligibility: [
      "OBC प्रवर्गातील मुलगी.",
      "कुटुंबाचे वार्षिक उत्पन्न ₹2.50 लाखांपर्यंत, सार्वजनिक SchemeData नुसार.",
      "Government-approved professional course व पात्र संस्था.",
      "Admission, institution type आणि deemed university बाबतची चालू GR अट तपासा."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "SchemeData extract मध्ये पूर्ण document checklist दिसली नाही. MahaDBT 2.0 scheme form मध्ये दाखवलेली सूचीच अंतिम समजा.",
    applicationMode: "MahaDBT 2.0 वर OBC Welfare Department अंतर्गत अर्ज.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A20E2AADEC5FCAFCAA9EF15C9E7BE6DA49EFF8397D1CB5063",
    sources: [
      { label: "MahaDBT — OBC Girl Professional Scholarship", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A20E2AADEC5FCAFCAA9EF15C9E7BE6DA49EFF8397D1CB5063" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["OBC girls", "professional courses", "100% fees", "scholarship"]
  },
  {
    slug: "obc-post-matric-scholarship",
    name: "Post-Matric Scholarship to OBC Students",
    category: "Students & Scholarships",
    audience: "महाराष्ट्रातील OBC post-matric विद्यार्थी",
    department: "OBC, SEBC, VJNT & SBC Welfare Department",
    schemeLevel: "Maharashtra State",
    benefit: "मंजूर Tuition Fee / Exam Fee व Course Group नुसार maintenance allowance. सार्वजनिक SchemeData मध्ये Hosteller साठी ₹150–₹425 व Day Scholar साठी ₹90–₹190 प्रतिमहिना गटानुसार नमूद.",
    eligibility: [
      "OBC प्रवर्गातील विद्यार्थी.",
      "महाराष्ट्र रहिवासी व मान्यताप्राप्त post-matric शिक्षण.",
      "कुटुंब उत्पन्न मर्यादा व इतर course-specific अटी चालू MahaDBT form मध्ये तपासा."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "संपूर्ण दस्तऐवज यादी सार्वजनिक extract मध्ये उपलब्ध नव्हती. MahaDBT 2.0 वर अर्ज उघडल्यावर नेमकी checklist दिसेल.",
    applicationMode: "MahaDBT 2.0 वर OBC Welfare Department निवडून अर्ज करा.",
    statusNote: "AY 2026-27 अर्ज MahaDBT 2.0 वर.",
    applyLabel: "MahaDBT 2.0 वर अर्ज",
    applyUrl: "https://mahadbt2.maharashtra.gov.in/",
    officialUrl: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AB02E984835E89FEFDB316E301CE6A991F41C5D42B01A7D7E",
    sources: [
      { label: "MahaDBT — OBC Post-Matric Scholarship", url: "https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51AB02E984835E89FEFDB316E301CE6A991F41C5D42B01A7D7E" },
      { label: "MahaDBT 2.0", url: "https://mahadbt2.maharashtra.gov.in/" }
    ],
    tags: ["OBC", "post matric", "scholarship", "maintenance"]
  },
  {
    slug: "pm-kisan-samman-nidhi",
    name: "प्रधानमंत्री किसान सन्मान निधी (PM-KISAN)",
    category: "Farmers",
    audience: "महाराष्ट्रातील पात्र जमीनधारक शेतकरी कुटुंबे",
    department: "कृषी व शेतकरी कल्याण विभाग, भारत सरकार",
    schemeLevel: "Central scheme available in Maharashtra",
    benefit: "पात्र शेतकरी कुटुंबाला दरवर्षी ₹6,000 तीन समान हप्त्यांत DBT द्वारे.",
    eligibility: [
      "योजनेच्या मार्गदर्शक सूचनांनुसार पात्र जमीनधारक शेतकरी कुटुंब.",
      "कुटुंबाची व्याख्या पती, पत्नी आणि अल्पवयीन मुले अशी.",
      "संस्थात्मक जमीनधारक, आयकरदाता, काही सरकारी अधिकारी / कर्मचारी, ठरावीक पेन्शनधारक व नोंदणीकृत व्यावसायिक यांसारख्या exclusion categories लागू.",
      "e-KYC अनिवार्य; जमीन नोंदी व राज्य पडताळणी आवश्यक."
    ],
    documents: [
      "आधार कार्ड.",
      "आधार-संलग्न बँक खात्याचे तपशील.",
      "शेतजमिनीची नोंद / Land Records.",
      "सक्रिय मोबाईल क्रमांक व e-KYC पडताळणी."
    ],
    documentStatus: "partial",
    documentNote: "ही online registration साठीची मूलभूत माहिती आहे. स्थानिक महसूल नोंदी व exclusion rules नुसार अतिरिक्त पडताळणी लागू शकते.",
    applicationMode: "PM-KISAN portal वर New Farmer Registration, e-KYC आणि Know Your Status उपलब्ध.",
    statusNote: "ऑनलाइन portal; e-KYC अनिवार्य.",
    applyLabel: "PM-KISAN अधिकृत पोर्टल",
    applyUrl: "https://pmkisan.gov.in/",
    officialUrl: "https://pmkisan.gov.in/",
    sources: [
      { label: "PM-KISAN — scheme details, exclusions व e-KYC", url: "https://pmkisan.gov.in/" }
    ],
    tags: ["शेतकरी", "₹6000", "DBT", "PM Kisan"]
  },
  {
    slug: "pm-krishi-sinchayee-yojana-micro-irrigation",
    name: "प्रधानमंत्री कृषी सिंचन योजना — Per Drop More Crop (Micro-Irrigation)",
    category: "Farmers",
    audience: "ठिबक / तुषार सिंचन बसवू इच्छिणारे पात्र शेतकरी",
    department: "कृषी विभाग, महाराष्ट्र",
    schemeLevel: "Joint scheme",
    benefit: "अधिकृत MahaDBT Farmer SchemeData नुसार Small / Marginal Farmers साठी 55% आणि इतर शेतकऱ्यांसाठी 45% subsidy; component व पात्रतेनुसार कमाल क्षेत्र मर्यादा लागू.",
    eligibility: [
      "आधार कार्ड आणि 7/12 व 8-A उतारा.",
      "SC/ST शेतकऱ्यांसाठी जात प्रमाणपत्र.",
      "पंप मोटरच्या कायमस्वरूपी विद्युत जोडणीचा पुरावा.",
      "MahaDBT pre-sanction मिळाल्यानंतरच अधिकृत विक्रेत्याकडून संच खरेदी करणे.",
      "सार्वजनिक SchemeData मध्ये पात्र component साठी 5 हेक्टर क्षेत्र मर्यादा आणि पूर्वीच्या लाभावर 7 / 10 वर्षांची मर्यादा नमूद."
    ],
    documents: [
      "आधार कार्ड.",
      "7/12 उतारा.",
      "8-A उतारा.",
      "वीज बिल.",
      "SC / ST असल्यास जात प्रमाणपत्र.",
      "पूर्वमंजुरीनंतर खरेदी केलेल्या संचाचे invoice / खरेदी पुरावा.",
      "Pre-Sanction Letter."
    ],
    documentStatus: "verified",
    documentNote: "MahaDBT Farmer SchemeData मधील checklist. Portalवरील चालू component, subsidy ceiling आणि पूर्वीच्या लाभाचे नियम अर्ज करण्यापूर्वी तपासा.",
    applicationMode: "MahaDBT Farmer portal वर Farmer ID वापरून component निवडा. Pre-sanction पूर्वी संच खरेदी करू नका; portal वर invoice upload ची वेळमर्यादा तपासा.",
    statusNote: "Farmer ID / Farmer portal वर चालू component availability तपासा.",
    applyLabel: "MahaDBT Farmer Portal",
    applyUrl: "https://mahadbt.maharashtra.gov.in/Farmer/AgriLogin/AgriLogin",
    officialUrl: "https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28",
    sources: [
      { label: "MahaDBT Farmer — PMKSY Micro Irrigation", url: "https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28" },
      { label: "MahaDBT Farmer Login / Farmer ID", url: "https://mahadbt.maharashtra.gov.in/Farmer/AgriLogin/AgriLogin" }
    ],
    tags: ["ठिबक", "तुषार", "irrigation", "subsidy", "farmer"]
  },
  {
    slug: "state-agriculture-mechanization-scheme",
    name: "राज्य कृषी यांत्रिकीकरण योजना",
    category: "Farmers",
    audience: "कृषी यंत्रे व अवजारे खरेदी करणारे पात्र शेतकरी",
    department: "कृषी विभाग, महाराष्ट्र",
    schemeLevel: "Maharashtra State",
    benefit: "कृषी यंत्रे व अवजारांच्या खरेदीसाठी आर्थिक सहाय्य / अनुदान. रक्कम यंत्राचा प्रकार, घटक, शेतकरी प्रवर्ग व चालू शासन मान्य दरांनुसार बदलते.",
    eligibility: [
      "आधार कार्ड.",
      "7/12 आणि 8-A उतारा.",
      "SC / ST शेतकऱ्यांसाठी जात प्रमाणपत्र.",
      "एकाच अर्जात निवडलेले components आणि portal selection rules लागू; एका component ची subsidy मंजूर होण्याचे नियम तपासा."
    ],
    documents: [
      "आधार कार्ड.",
      "7/12 उतारा.",
      "8-A उतारा.",
      "SC / ST असल्यास जात प्रमाणपत्र.",
      "बँक व Farmer ID तपशील — portal profile मध्ये आवश्यकतेनुसार."
    ],
    documentStatus: "partial",
    documentNote: "अधिकृत SchemeData मध्ये Aadhaar, 7/12, 8-A आणि लागू असल्यास जात प्रमाणपत्र स्पष्ट आहे. निवडलेल्या यंत्रासाठी quotation / invoice / pre-sanction कागदपत्रांची चालू यादी portal वर तपासा.",
    applicationMode: "MahaDBT Farmer portal वर Farmer ID द्वारे नोंदणी / अर्ज; चालू घटक निवडा.",
    statusNote: "Farmer portal वर component आणि अर्जाची उपलब्धता तपासा.",
    applyLabel: "MahaDBT Farmer Portal",
    applyUrl: "https://mahadbt.maharashtra.gov.in/Farmer/AgriLogin/AgriLogin",
    officialUrl: "https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51A147B39AD4D6A9082",
    sources: [
      { label: "MahaDBT — State Agriculture Mechanization Scheme", url: "https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51A147B39AD4D6A9082" },
      { label: "MahaDBT Farmer Portal / Farmer ID", url: "https://mahadbt.maharashtra.gov.in/Farmer/AgriLogin/AgriLogin" }
    ],
    tags: ["farm mechanization", "tractor", "implements", "subsidy"]
  },
  {
    slug: "mahatma-jyotirao-phule-jan-arogya-yojana",
    name: "महात्मा ज्योतिराव फुले जन आरोग्य योजना + आयुष्मान भारत PM-JAY",
    category: "Health & Medical",
    audience: "महाराष्ट्रातील पात्र कुटुंबे / रहिवासी",
    department: "सार्वजनिक आरोग्य विभाग, महाराष्ट्र व केंद्र सरकार",
    schemeLevel: "Joint scheme",
    benefit: "1 जुलै 2024 पासून विस्तारित एकत्रित योजनेत महाराष्ट्रातील सर्व लोकसंख्येला पात्र नेटवर्क रुग्णालयांत secondary व tertiary hospitalization उपचारांसाठी प्रति कुटुंब प्रति वर्ष ₹5 लाख family-floater cashless cover.",
    eligibility: [
      "महाराष्ट्रातील रहिवासी / कुटुंब; अधिकृत एकत्रित योजनेच्या लाभार्थी अटी लागू.",
      "उपचार सूचीबद्ध specialty / procedure मध्ये असावा.",
      "Empanelled Government / Private network hospital मध्ये सेवा घ्यावी.",
      "Pre-existing diseases day one पासून covered असल्याचे अधिकृत जिल्हा परिषद योजना पान नमूद करते."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "वेगवेगळ्या लाभार्थी श्रेणी व रुग्णालय प्रक्रियेनुसार ओळखपत्र / रेशन कार्ड / आधार किंवा रहिवासी पुरावा तपासला जाऊ शकतो. एकच सार्वत्रिक upload checklist सार्वजनिक summary मध्ये दिलेली नाही; रुग्णालयातील Arogya Mitra कडून पात्रता व चालू दस्तऐवज तपासा.",
    applicationMode: "योजनेतील नेटवर्क रुग्णालयात Arogya Mitra / scheme desk कडे संपर्क करा; उपचारापूर्वी package व पात्रता तपासा.",
    statusNote: "स्वतंत्र cash application नाही; empanelled hospital help desk द्वारे पात्रता तपासणी.",
    applyLabel: "MJPJAY अधिकृत पोर्टल",
    applyUrl: "https://www.jeevandayee.gov.in/",
    officialUrl: "https://zpjalna.maharashtra.gov.in/en/scheme/pradhan-mantri-jan-arogya-yojana-and-mahatma-jyotirao-phule-jan-arogya-yojana/",
    sources: [
      { label: "जिल्हा परिषद Jalna — एकत्रित योजनेचे coverage", url: "https://zpjalna.maharashtra.gov.in/en/scheme/pradhan-mantri-jan-arogya-yojana-and-mahatma-jyotirao-phule-jan-arogya-yojana/" },
      { label: "MJPJAY अधिकृत पोर्टल", url: "https://www.jeevandayee.gov.in/" }
    ],
    tags: ["आरोग्य", "cashless", "₹5 lakh", "hospital", "PMJAY"]
  },
  {
    slug: "antyodaya-anna-yojana",
    name: "अंत्योदय अन्न योजना (AAY)",
    category: "Food & Basic Needs",
    audience: "अत्यंत गरीब / असुरक्षित कुटुंबे व पात्र AAY रेशन कार्डधारक",
    department: "अन्न, नागरी पुरवठा व ग्राहक संरक्षण विभाग, महाराष्ट्र",
    schemeLevel: "Joint scheme",
    benefit: "AAY रेशन कार्डधारक कुटुंबाला दरमहा 35 किलो अन्नधान्य; महाराष्ट्र अन्न विभागाच्या पानावर सध्या मोफत वितरण नमूद आहे.",
    eligibility: [
      "अंत्योदय निकषानुसार अत्यंत गरीब कुटुंब.",
      "विधवा / दिव्यांग / गंभीर आजारग्रस्त / 60 वर्षे किंवा अधिक वयाचे कुटुंबप्रमुख, एकल महिला/पुरुष किंवा उपजीविकेचे खात्रीशीर साधन नसलेले व इतर प्राधान्य गट यांचा समावेश निकषांनुसार.",
      "अंतिम निवड राज्याच्या AAY target व अन्न सुरक्षा पात्रता निकषांनुसार."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "AAY निवडीसाठी पूर्ण कागदपत्र यादी या public summary मध्ये नाही. Ration Card Management System किंवा स्थानिक Rationing Office मधील चालू सूची वापरा.",
    applicationMode: "जवळच्या Rationing Office मध्ये चौकशी किंवा Citizen's Corner मधील Ration Card Management System वापरा.",
    statusNote: "रेशन कार्ड / स्थानिक Rationing Office प्रक्रिया.",
    applyLabel: "महाराष्ट्र अन्न विभाग",
    applyUrl: "https://rcms.mahafood.gov.in/",
    officialUrl: "https://mahafood.gov.in/en/scheme/antyodaya-anna-yojana-aay/",
    sources: [
      { label: "अन्न विभाग — Antyodaya Anna Yojana", url: "https://mahafood.gov.in/en/scheme/antyodaya-anna-yojana-aay/" },
      { label: "Ration Card Management System", url: "https://rcms.mahafood.gov.in/" }
    ],
    tags: ["रेशन", "food grains", "AAY", "35 kg"]
  },
  {
    slug: "divyang-self-employment-financial-assistance",
    name: "दिव्यांग व्यक्तींना स्वयंरोजगारासाठी आर्थिक सहाय्य",
    category: "Disability & Social Security",
    audience: "40% किंवा अधिक दिव्यांगत्व असलेले 18–40 वर्षे वयोगटातील अर्जदार",
    department: "दिव्यांग सक्षमीकरण विभाग, महाराष्ट्र",
    schemeLevel: "Maharashtra State",
    benefit: "कमाल project cost ₹1,50,000; त्यापैकी 20% अनुदान (कमाल ₹30,000) आणि 80% बँक कर्ज.",
    eligibility: [
      "वार्षिक उत्पन्न मर्यादा ₹1,00,000.",
      "वयोमर्यादा 18 ते 40 वर्षे.",
      "किमान 40% दिव्यांगत्व.",
      "महाराष्ट्र रहिवासी पुरावा आवश्यक."
    ],
    documents: [
      "आधार कार्ड.",
      "व्यवसाय अहवाल / project proposal.",
      "उत्पन्न प्रमाणपत्र.",
      "बँक पासबुक.",
      "दिव्यांगत्व प्रमाणपत्र / UDID.",
      "अधिवास प्रमाणपत्र."
    ],
    documentStatus: "verified",
    documentNote: "दिव्यांग सहाय्यक पोर्टलच्या योजनेच्या पानावर age, income, disability आणि documents स्पष्ट नमूद आहेत.",
    applicationMode: "दिव्यांग सहाय्यक पोर्टलवरील scheme page उघडून अर्ज प्रक्रिया सुरू करा; आवश्यकतेनुसार login / पडताळणी लागू.",
    statusNote: "अधिकृत scheme page वर अर्जासाठी पर्याय उपलब्ध.",
    applyLabel: "दिव्यांग सहाय्यक — अर्ज तपशील",
    applyUrl: "https://divyangsahayak.maharashtra.gov.in/site/scheme-detail?id=76",
    officialUrl: "https://divyangsahayak.maharashtra.gov.in/site/scheme-detail?id=76",
    sources: [
      { label: "दिव्यांग सक्षमीकरण विभाग — स्वयंरोजगार सहाय्य", url: "https://divyangsahayak.maharashtra.gov.in/site/scheme-detail?id=76" },
      { label: "दिव्यांग सहाय्यक पोर्टल मार्गदर्शन", url: "https://divyangsahayak.maharashtra.gov.in/site/help" }
    ],
    tags: ["दिव्यांग", "self employment", "loan", "subsidy", "UDID"]
  },
  {
    slug: "divyang-assistive-devices-financial-assistance",
    name: "दिव्यांग व्यक्तींसाठी सहाय्यक साधने व उपकरणांसाठी आर्थिक सहाय्य",
    category: "Disability & Social Security",
    audience: "40% किंवा अधिक दिव्यांगत्व असलेले महाराष्ट्रातील अर्जदार",
    department: "दिव्यांग सक्षमीकरण विभाग, महाराष्ट्र",
    schemeLevel: "Maharashtra State",
    benefit: "आवश्यक सहाय्यक उपकरणांसाठी उत्पन्न slab नुसार मदत. पोर्टलवर वार्षिक उत्पन्न मर्यादा ₹24,000 व मासिक उत्पन्नानुसार ₹3,000 पर्यंत / 50% सहाय्याचे slabs दाखवले आहेत; मंजूर रक्कम साधन व पात्रतेनुसार तपासा.",
    eligibility: [
      "किमान 40% दिव्यांगत्व.",
      "महाराष्ट्र रहिवासी पुरावा आवश्यक.",
      "वयोमर्यादा नाही.",
      "पोर्टलवरील उत्पन्न मर्यादा व मासिक slab जुळवून पहा; अर्जापूर्वी विभागाकडून खात्री करा."
    ],
    documents: [
      "डॉक्टरांचे शिफारस पत्र.",
      "उत्पन्न प्रमाणपत्र.",
      "दिव्यांगत्व प्रमाणपत्र.",
      "आधार कार्ड."
    ],
    documentStatus: "verified",
    documentNote: "अधिकृत page वर annual income ₹24,000 अशी मर्यादा व स्वतंत्र monthly income benefit slabs दोन्ही नमूद आहेत. त्यामुळे नेमका लागू slab अर्ज करण्यापूर्वी विभागाकडून पुष्टी करा.",
    applicationMode: "दिव्यांग सहाय्यक पोर्टलवरील scheme detail मधून अर्ज करा.",
    statusNote: "अधिकृत scheme page वर अर्ज प्रक्रिया उपलब्ध.",
    applyLabel: "दिव्यांग सहाय्यक — अर्ज तपशील",
    applyUrl: "https://divyangsahayak.maharashtra.gov.in/site/scheme-detail?id=80",
    officialUrl: "https://divyangsahayak.maharashtra.gov.in/site/scheme-detail?id=80",
    sources: [
      { label: "दिव्यांग सहाय्यक — उपकरण सहाय्य", url: "https://divyangsahayak.maharashtra.gov.in/site/scheme-detail?id=80" },
      { label: "दिव्यांग सहाय्यक — अर्ज मार्गदर्शन", url: "https://divyangsahayak.maharashtra.gov.in/site/help" }
    ],
    tags: ["दिव्यांग", "assistive devices", "UDID", "equipment"]
  },
  {
    slug: "mukhyamantri-yuva-karya-prashikshan-yojana",
    name: "मुख्यमंत्री युवा कार्य प्रशिक्षण योजना (CMYKPY)",
    category: "Youth & Employment",
    audience: "शैक्षणिक पात्रतेनुसार प्रशिक्षण / कामाचा अनुभव घेऊ इच्छिणारे युवक-युवती",
    department: "कौशल्य, रोजगार, उद्योजकता व नाविन्यता विभाग, महाराष्ट्र",
    schemeLevel: "Maharashtra State",
    benefit: "कामावर आधारित प्रशिक्षण कार्यक्रम. मागील अधिकृत प्रसिद्धीमध्ये 12वी उत्तीर्णांसाठी ₹6,000, ITI / Diploma साठी ₹8,000 आणि पदवी / पदव्युत्तरांसाठी ₹10,000 प्रतिमहिना stipend नमूद होते; पुढील फेरीसाठी दर व अटी नव्या GR नुसार तपासा.",
    eligibility: [
      "शैक्षणिक पात्रता, वय, रोजगार स्थिती आणि नोंदणी अटी प्रत्येक फेरीच्या जाहिरातीनुसार.",
      "नियोक्ता / प्रशिक्षण संस्था आणि युवक यांची portal नोंदणी आवश्यक असू शकते.",
      "शेवटच्या आढळलेल्या SARTHI listing मध्ये 16 जुलै ते 30 सप्टेंबर 2026 ची फेरी Closed दाखवली आहे."
    ],
    documents: [],
    documentStatus: "not-published",
    documentNote: "प्रत्येक नवीन फेरीची जाहिरात वेगळी असते; Aadhaar, शिक्षण प्रमाणपत्र, बँक तपशील आणि portal वर मागितलेले इतर पुरावे नव्या notification नुसारच द्या. मागील फेरीचे documents पुढील फेरीला तंतोतंत लागू आहेत असे गृहीत धरू नका.",
    applicationMode: "MahaSwayam / CMYKPY portal आणि नवीन शासन जाहिरात तपासा. येथे शेवटची सूचीबद्ध फेरी बंद असल्याचे दिसते.",
    statusNote: "शेवटची सूचीबद्ध फेरी 30 सप्टेंबर 2026 रोजी Closed — पुढील जाहिरात तपासा.",
    applyLabel: "CMYKPY / MahaSwayam सूचना",
    applyUrl: "https://sarthi.maharashtra.gov.in/announcement/skill",
    officialUrl: "https://sarthi.maharashtra.gov.in/announcement/skill",
    sources: [
      { label: "SARTHI — फेरीची स्थिती (Closed)", url: "https://sarthi.maharashtra.gov.in/announcement/skill" },
      { label: "महाराष्ट्र शासन — योजनेचा आधीचा stipend तपशील", url: "https://dgipr.maharashtra.gov.in/sites/default/files/2024-10/लोक राज्य%20जुलै%20-%20ऑगस्ट%20२०२४.pdf" }
    ],
    tags: ["युवा", "employment", "training", "stipend", "CMYKPY"]
  }
];
