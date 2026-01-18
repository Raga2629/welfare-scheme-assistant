


/*************************
 GLOBAL LANGUAGE STATE
*************************/
let currentLang = "en";
let lastVoiceMessage = "";
let lastMatchedSchemes = [];
let showingAllSchemes= false;
let currentlySpeakingScheme = null;
let isSpeaking = false;


window.addEventListener("load", () => {
  const btn = document.getElementById("startAgainBtn");
  if (btn) btn.style.display = "none";
});


/*************************
 SCHEME DATA (ALL LANGUAGES + LINKS)
*************************/
const schemesData = {
  mahalakshmi: {
    image:"https://tse4.mm.bing.net/th/id/OIP.xsGwqU9bwIGOLJ4Mp5pcZwHaEU?w=288&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    name: {
      en: "Mahalakshmi Scheme",
      te: "మహాలక్ష్మి పథకం",
      hi: "महालक्ष्मी योजना"
    },
    desc: {
      en: "Financial support for poor women.\nFree bus travel facility.\nSubsidized LPG connection.\nImproves women empowerment.",
      te: "పేద మహిళలకు ఆర్థిక సహాయం.\nఉచిత బస్ ప్రయాణం.\nసబ్సిడీ గ్యాస్ కనెక్షన్.\nమహిళల శక్తివంతీకరణ.",
      hi: "गरीब महिलाओं को आर्थिक सहायता.\nमुफ्त बस यात्रा.\nरियायती गैस कनेक्शन.\nमहिला सशक्तिकरण."
    },
    voice: {
      en: "Mahalakshmi scheme supports poor women with money, free travel and gas subsidy.",
      te: "మహాలక్ష్మి స్కీమ్ మహిళలకు డబ్బు సహాయం, ఉచిత ప్రయాణం, గ్యాస్ సబ్సిడీ ఇస్తుంది.",
      hi: "महालक्ष्मी योजना महिलाओं को आर्थिक सहायता और मुफ्त यात्रा देती है।"
    },
    link: "https://www.govtschemes.in/telangana-mahalakshmi-scheme"
  },

  rythuBandhu: {
    image:"https://sarkariyojnaa.org/wp-content/uploads/2023/04/Rythu-Bandhu-Scheme.png",
    name: {
      en: "Rythu Bandhu",
      te: "రైతు బంధు",
      hi: "रायथु बंधु"
    },
    desc: {
      en: "Financial help for crop investment.\nSupport per acre.\nGiven every season.\nHelps reduce farmer debt.",
      te: "పంట పెట్టుబడికి డబ్బు.\nఎకరాకు మద్దతు.\nప్రతి సీజన్ సహాయం.\nరైతుల అప్పులు తగ్గింపు.",
      hi: "फसल निवेश सहायता.\nप्रति एकड़ मदद.\nहर मौसम लाभ.\nकर्ज कम करता है."
    },
    voice: {
      en: "Rythu Bandhu provides crop investment support to farmers.",
      te: "రైతు బంధు రైతులకు పంట పెట్టుబడికి సహాయం ఇస్తుంది.",
      hi: "रायथु बंधु किसानों को खेती सहायता देता है।"
    },
    link: "https://rythubandhu.telangana.gov.in/"
  },

  rythuBima: {
    image:"https://cdn.siasat.com/wp-content/uploads/2023/05/Before-11.png",
    name: {
      en: "Rythu Bima",
      te: "రైతు బీమా",
      hi: "रायथु बीमा"
    },
    desc: {
      en: "Life insurance for farmers.\nFinancial support to families.\nCovers accidental death.\nProvides security.",
      te: "రైతులకు జీవ బీమా.\nకుటుంబాలకు భద్రత.\nఅకస్మాత్తు మరణ కవర్.\nఆర్థిక రక్షణ.",
      hi: "किसानों का जीवन बीमा.\nपरिवार सुरक्षा.\nदुर्घटना कवर.\nआर्थिक सुरक्षा."
    },
    voice: {
      en: "Rythu Bima gives life insurance protection to farmers.",
      te: "రైతు బీమా రైతులకు భీమా రక్షణ ఇస్తుంది.",
      hi: "रायथु बीमा किसानों को बीमा सुरक्षा देता है।"
    },
    link: "https://rythubima.telangana.gov.in/"
  },

  aasara: {
    image:"https://media.telanganatoday.com/wp-content/uploads/2022/09/Aasara.jpg",
    name: {
      en: "Aasara Pension",
      te: "ఆసరా పెన్షన్",
      hi: "आसरा पेंशन"
    },
    desc: {
      en: "Monthly pension for elderly.\nSupport for disabled.\nHelps daily expenses.\nImproves dignity.",
      te: "వృద్ధులకు పెన్షన్.\nవికలాంగులకు మద్దతు.\nరోజువారీ ఖర్చులకు.\nగౌరవం పెరుగుతుంది.",
      hi: "बुजुर्गों को पेंशन.\nविकलांग सहायता.\nदैनिक खर्च मदद.\nसम्मान बढ़ाता है."
    },
    voice: {
      en: "Aasara pension supports elderly citizens every month.",
      te: "ఆసరా పెన్షన్ వృద్ధులకు నెలవారీ సహాయం ఇస్తుంది.",
      hi: "आसरा पेंशन बुजुर्गों को मासिक सहायता देती है।"
    },
    link: "https://aasara.telangana.gov.in/"
  },

  ration: {
    image:"data:image/webp;base64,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",
    name: {
      en: "Ration Card (PDS)",
      te: "రేషన్ కార్డు",
      hi: "राशन कार्ड"
    },
    desc: {
      en: "Subsidized food grains.\nSupports poor families.\nEnsures food security.\nMonthly supply.",
      te: "తక్కువ ధరలో ఆహారం.\nపేద కుటుంబాలకు మద్దతు.\nఆహార భద్రత.\nనెలవారీ సరఫరా.",
      hi: "सस्ती दर पर अनाज.\nगरीब परिवार सहायता.\nखाद्य सुरक्षा.\nमासिक आपूर्ति."
    },
    voice: {
      en: "Ration card provides food at subsidized prices.",
      te: "రేషన్ కార్డు తక్కువ ధరలో ఆహారం ఇస్తుంది.",
      hi: "राशन कार्ड सस्ती दर पर भोजन देता है।"
    },
    link: "https://epds.telangana.gov.in/"
  },

  ayushman: {
    image:"https://media.ibc24.in/wp-content/uploads/2024/04/Kya-Hai-Ayushman-Bharat-Yojana.jpg",
    name: {
      en: "Ayushman Bharat",
      te: "ఆయుష్మాన్ భారత్",
      hi: "आयुष्मान भारत"
    },
    desc: {
      en: "Free health insurance.\nCovers hospital expenses.\nCashless treatment.\nFor poor families.",
      te: "ఉచిత ఆరోగ్య బీమా.\nఆసుపత్రి ఖర్చులు కవర్.\nనగదు అవసరం లేదు.\nపేద కుటుంబాలకు.",
      hi: "मुफ्त स्वास्थ्य बीमा.\nअस्पताल खर्च कवर.\nकैशलेस इलाज.\nगरीब परिवारों के लिए."
    },
    voice: {
      en: "Ayushman Bharat provides free health insurance.",
      te: "ఆయుష్మాన్ భారత్ ఉచిత ఆరోగ్య బీమా ఇస్తుంది.",
      hi: "आयुष्मान भारत मुफ्त स्वास्थ्य बीमा देता है।"
    },
    link: "https://pmjay.gov.in/"
  },

  pmAwas: {
    image:"https://www.timesbull.com/wp-content/uploads/2024/08/PM-Awas-Yojana-1-jpg.webp",
    name: {
      en: "PM Awas Yojana",
      te: "పీఎం ఆవాస్ యోజన",
      hi: "पीएम आवास योजना"
    },
    desc: {
      en: "Housing support for poor.\nFinancial assistance.\nUrban and rural coverage.\nImproves living conditions.",
      te: "పేదలకు గృహ సహాయం.\nఆర్థిక మద్దతు.\nగ్రామీణ, పట్టణాలకు.\nజీవన ప్రమాణాలు మెరుగుపరుస్తుంది.",
      hi: "गरीबों को आवास सहायता.\nआर्थिक समर्थन.\nग्रामीण और शहरी.\nजीवन स्तर सुधार."
    },
    voice: {
      en: "PM Awas Yojana helps poor families build houses.",
      te: "పీఎం ఆవాస్ యోజన పేద కుటుంబాలకు ఇల్లు నిర్మించేందుకు సహాయం చేస్తుంది.",
      hi: "पीएम आवास योजना गरीब परिवारों को घर देती है।"
    },
    link: "https://pmaymis.gov.in/"
  },

  janDhan: {
    image:"https://tse1.mm.bing.net/th/id/OIP.u3gnV4rJsDzrqsSZrOKBYAHaEe?rs=1&pid=ImgDetMain&o=7&rm=3",
    name: {
      en: "PM Jan Dhan Yojana",
      te: "పీఎం జనధన్ యోజన",
      hi: "पीएम जन धन योजना"
    },
    desc: {
      en: "Zero balance bank account.\nDirect benefit transfer.\nInsurance cover.\nFinancial inclusion.",
      te: "సున్నా బ్యాలెన్స్ ఖాతా.\nప్రత్యక్ష లాభాల బదిలీ.\nబీమా కవర్.\nఆర్థిక చేర్పు.",
      hi: "शून्य बैलेंस खाता.\nसीधे लाभ.\nबीमा सुरक्षा.\nवित्तीय समावेशन."
    },
    voice: {
      en: "Jan Dhan Yojana provides banking access to everyone.",
      te: "జనధన్ యోజన ప్రతి ఒక్కరికీ బ్యాంకింగ్ సౌకర్యం ఇస్తుంది.",
      hi: "जन धन योजना बैंकिंग सुविधा देती है।"
    },
    link: "https://pmjdy.gov.in/"
  },

  mgnrega: {
    image:"https://education.sakshi.com/sites/default/files/images/2024/04/02/mgnrega-1712067881.jpg",
    name: {
      en: "MGNREGA",
      te: "ఎంఎజిఎన్ఆర్ఈజీఏ",
      hi: "मनरेगा"
    },
    desc: {
      en: "Guaranteed rural employment.\n100 days work.\nWage support.\nImproves livelihood.",
      te: "గ్రామీణ ఉపాధి హామీ.\n100 రోజుల పని.\nవేతన మద్దతు.\nజీవనోపాధి మెరుగుదల.",
      hi: "ग्रामीण रोजगार गारंटी.\n100 दिन काम.\nमजदूरी सहायता.\nजीविका सुधार."
    },
    voice: {
      en: "MGNREGA guarantees work for rural labourers.",
      te: "ఎంఎజిఎన్ఆర్ఈజీఏ గ్రామీణ కార్మికులకు పని ఇస్తుంది.",
      hi: "मनरेगा ग्रामीण मजदूरों को काम देता है।"
    },
    link: "https://nrega.nic.in/"
  },
    preMatric: {
    image:"https://th.bing.com/th/id/OIP.ozy2V8jlWG6YuQAaVUFGXwHaEK?w=288&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    name: {
      en: "Pre-Matric Scholarship",
      te: "ప్రీ-మెట్రిక్ స్కాలర్‌షిప్",
      hi: "प्री-मैट्रिक छात्रवृत्ति"
    },
    desc: {
      en: "Scholarship for students below 18 years.\nFor boys and girls.\nFor rural and urban areas.\nSupports education expenses.",
      te: "18 సంవత్సరాల లోపు విద్యార్థులకు స్కాలర్‌షిప్.\nఅబ్బాయిలు, అమ్మాయిలకు.\nగ్రామీణ మరియు పట్టణ ప్రాంతాలకు.\nవిద్య ఖర్చులకు సహాయం.",
      hi: "18 वर्ष से कम छात्रों के लिए छात्रवृत्ति.\nलड़के और लड़कियों के लिए.\nग्रामीण और शहरी क्षेत्रों के लिए."
    },
    voice: {
      en: "Pre-Matric Scholarship supports school students financially.",
      te: "ప్రీ మెట్రిక్ స్కాలర్‌షిప్ విద్యార్థులకు ఆర్థిక సహాయం ఇస్తుంది.",
      hi: "प्री-मैट्रिक छात्रवृत्ति छात्रों को आर्थिक मदद देती है।"
    },
    link: "https://scholarships.gov.in"
  },

  pmCaresChild: {
    image:"https://th.bing.com/th/id/OIP.GyRvOcLYpP3GrStdqsEHbgHaD8?w=299&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    name: {
      en: "PM CARES for Children",
      te: "పీఎం కేర్స్ బాలల పథకం",
      hi: "पीएम केयर्स बाल योजना"
    },
    desc: {
      en: "Support for children below 18.\nEducation and financial assistance.\nFor boys and girls.\nRural and urban.",
      te: "18 లోపు పిల్లలకు సహాయం.\nవిద్య మరియు ఆర్థిక మద్దతు.\nఅబ్బాయిలు, అమ్మాయిలకు.",
      hi: "18 वर्ष से कम बच्चों के लिए सहायता.\nशिक्षा और आर्थिक सहयोग."
    },
    voice: {
      en: "PM CARES for Children supports orphaned and vulnerable children.",
      te: "పీఎం కేర్స్ పిల్లలకు రక్షణ ఇస్తుంది.",
      hi: "पीएम केयर्स बच्चों को सहायता देता है।"
    },
    link: "https://pmcaresforchildren.in"
  },

  divyangScholarship: {
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN4HIOugSqTIfVANoA8_jWihZ-gsAr7YmRzg&s",
    name: {
      en: "Differently-Abled Scholarship",
      te: "వికలాంగుల స్కాలర్‌షిప్",
      hi: "दिव्यांग छात्रवृत्ति"
    },
    desc: {
      en: "Scholarship for disabled students.\nClass 9 to 12.\nMonthly stipend.\nDisability certificate required.",
      te: "వికలాంగ విద్యార్థులకు స్కాలర్‌షిప్.\n9 నుంచి 12 తరగతి.\nనెలవారీ సహాయం.",
      hi: "दिव्यांग छात्रों के लिए छात्रवृत्ति.\nकक्षा 9 से 12."
    },
    voice: {
      en: "Differently abled scholarship supports disabled students.",
      te: "వికలాంగుల స్కాలర్‌షిప్ విద్యార్థులకు మద్దతు ఇస్తుంది.",
      hi: "दिव्यांग छात्रवृत्ति छात्रों को सहायता देती है।"
    },
    link: "https://services.india.gov.in"
  },

  pmVishwakarma: {
    image:"https://vajiraoias.com/wp-content/uploads/2023/10/05-3.jpg",
    name: {
      en: "PM Vishwakarma Yojana",
      te: "పీఎం విశ్వకర్మ యోజన",
      hi: "पीएम विश्वकर्मा योजना"
    },
    desc: {
      en: "Skill training for artisans.\nToolkit incentive.\nLow-interest loans.\nFor men above 18.",
      te: "నైపుణ్య శిక్షణ.\nపరికరాల సహాయం.\nతక్కువ వడ్డీ రుణాలు.",
      hi: "कौशल प्रशिक्षण.\nउपकरण सहायता.\nकम ब्याज ऋण."
    },
    voice: {
      en: "PM Vishwakarma helps skilled workers start businesses.",
      te: "విశ్వకర్మ పథకం నైపుణ్య కార్మికులకు సహాయం చేస్తుంది.",
      hi: "विश्वकर्मा योजना कारीगरों की मदद करती है।"
    },
    link: "https://pmvishwakarma.gov.in/"
  },

  mudra: {
    image:"https://images.goodreturns.in/img/2024/02/pradhan-mantri-mudra-yojana-1707468359.jpg",
    name: {
      en: "PM Mudra Yojana",
      te: "ముద్ర యోజన",
      hi: "मुद्रा योजना"
    },
    desc: {
      en: "Loans up to 10 lakhs.\nFor women entrepreneurs.\nNo collateral.\nFor business.",
      te: "10 లక్షల వరకు రుణం.\nమహిళల వ్యాపారాలకు.\nహామీ అవసరం లేదు.",
      hi: "10 लाख तक ऋण.\nमहिला उद्यमियों के लिए."
    },
    voice: {
      en: "Mudra Yojana provides business loans to women.",
      te: "ముద్ర యోజన మహిళలకు వ్యాపార రుణాలు ఇస్తుంది.",
      hi: "मुद्रा योजना महिलाओं को ऋण देती है।"
    },
    link: "https://www.mudra.org.in/"
  },

  eShram: {
    image:"https://images.hindustantimes.com/tech/img/2021/10/02/960x540/eShram_1633184378104_1633184383940.jpg",
    name: {
      en: "e-Shram",
      te: "ఈ-శ్రమ్",
      hi: "ई-श्रम"
    },
    desc: {
      en: "For unorganized workers.\nAccident insurance.\nAccess to welfare schemes.\nRural and urban.",
      te: "అసంఘటిత కార్మికులకు.\nప్రమాద బీమా.\nసంక్షేమ పథకాలు.",
      hi: "असंगठित श्रमिकों के लिए.\nदुर्घटना बीमा."
    },
    voice: {
      en: "e-Shram provides insurance to unorganized workers.",
      te: "ఈ-శ్రమ్ కార్మికులకు భీమా ఇస్తుంది.",
      hi: "ई-श्रम मजदूरों को बीमा देता है।"
    },
    link: "https://eshram.gov.in"
  }

};

/*************************
 UI TEXT
*************************/
const textData = {
  en: {
    title: "Welfare Scheme Assistant",
    start: "Start",
    details: "Your Details",
    age: "Age Group",
    gender: "Gender",
    category: "Category",
    area: "Area",
    disability: "Disability",

    introTitle: "▶️ Start Checking Schemes",
    introDesc:
      "Answer a few simple questions to find government welfare schemes that may help you.",
    startBtn: "Start",
    voiceGuideBtn: "🔊 Start Voice Guide"
  },

  te: {
    title: "సంక్షేమ పథకాల సహాయకుడు",
    start: "ప్రారంభించండి",
    details: "మీ వివరాలు",
    age: "వయస్సు వర్గం",
    gender: "లింగం",
    category: "వర్గం",
    area: "ప్రాంతం",
    disability: "వికలాంగత",

    introTitle: "▶️ పథకాల పరిశీలన ప్రారంభించండి",
    introDesc:
      "కొన్ని సులభమైన ప్రశ్నలకు సమాధానం ఇవ్వడం ద్వారా మీకు ఉపయోగపడే సంక్షేమ పథకాలను తెలుసుకోండి.",
    startBtn: "ప్రారంభించండి",
    voiceGuideBtn: "🔊 వాయిస్ మార్గదర్శకం"
  },

  hi: {
    title: "कल्याण योजना सहायक",
    start: "शुरू करें",
    details: "आपका विवरण",
    age: "आयु वर्ग",
    gender: "लिंग",
    category: "श्रेणी",
    area: "क्षेत्र",
    disability: "दिव्यांगता",

    introTitle: "▶️ योजनाएँ जाँचें",
    introDesc:
      "कुछ आसान प्रश्नों का उत्तर देकर अपने लिए उपयुक्त सरकारी योजनाएँ जानें।",
    startBtn: "शुरू करें",
    voiceGuideBtn: "🔊 वॉइस गाइड शुरू करें"
  }
};

const optionData = {
  gender: {
    en: {
      "": "Select",
      Female: "Female",
      Male: "Male"
    },
    te: {
      "": "ఎంచుకోండి",
      Female: "స్త్రీ",
      Male: "పురుషుడు"
    },
    hi: {
      "": "चुनें",
      Female: "महिला",
      Male: "पुरुष"
    }
  },

  category: {
    en: {
      "": "Select",
      Student: "Student",
      Farmer: "Farmer",
      Labourer: "Labourer",
      Elderly: "Elderly",
      "Poor / Low Income": "Poor / Low Income",
      Homemaker: "Homemaker"
    },
    te: {
      "": "ఎంచుకోండి",
      Student: "విద్యార్థి",
      Farmer: "రైతు",
      Labourer: "కార్మికుడు",
      Elderly: "వృద్ధుడు",
      "Poor / Low Income": "పేద / తక్కువ ఆదాయం",
      Homemaker: "గృహిణి"
    },
    hi: {
      "": "चुनें",
      Student: "छात्र",
      Farmer: "किसान",
      Labourer: "मज़दूर",
      Elderly: "वरिष्ठ नागरिक",
      "Poor / Low Income": "गरीब / कम आय",
      Homemaker: "गृहिणी"
    }
  },

  area: {
    en: {
      "": "Select",
      Rural: "Rural",
      Urban: "Urban"
    },
    te: {
      "": "ఎంచుకోండి",
      Rural: "గ్రామీణ",
      Urban: "పట్టణ"
    },
    hi: {
      "": "चुनें",
      Rural: "ग्रामीण",
      Urban: "शहरी"
    }
  },

  age: {
    en: {
      "": "Select",
      Youth: "Youth (18–35)",
      Adult: "Adult (36–59)",
      Senior: "Senior (60+)"
    },
    te: {
      "": "ఎంచుకోండి",
      Youth: "యువకులు (18–35)",
      Adult: "ప్రాప్తవయసు (36–59)",
      Senior: "వృద్ధులు (60+)"
    },
    hi: {
      "": "चुनें",
      Youth: "युवा (18–35)",
      Adult: "वयस्क (36–59)",
      Senior: "वरिष्ठ (60+)"
    }
  },

  disability: {
    en: {
      "": "Select",
      Yes: "Yes",
      No: "No"
    },
    te: {
      "": "ఎంచుకోండి",
      Yes: "అవును",
      No: "కాదు"
    },
    hi: {
      "": "चुनें",
      Yes: "हाँ",
      No: "नहीं"
    }
  }
};




function updateSelectOptions() {
  const lang = currentLang;

  updateSelect("gender", optionData.gender[lang]);
  updateSelect("category", optionData.category[lang]);
  updateSelect("area", optionData.area[lang]);
  updateSelect("age", optionData.age[lang]);
  updateSelect("disability", optionData.disability[currentLang]);

}

function updateSelect(id, options) {
  const select = document.getElementById(id);
  const previousValue = select.value; // ✅ keep old value

  select.innerHTML = "";

  Object.entries(options).forEach(([value, label]) => {
    const opt = document.createElement("option");
    opt.value = value;      // 🔒 FIXED VALUE
    opt.textContent = label; // 🌐 TRANSLATED TEXT
    select.appendChild(opt);
  });

  // ✅ Restore value safely
  select.value = previousValue;
}




/*************************
 LANGUAGE SWITCH
*************************/
function changeLanguage() {
  currentLang = document.getElementById("language").value;

  // -------- INTRO PAGE --------
document.getElementById("introTitle").innerText =
  textData[currentLang].introTitle;

document.getElementById("introDesc").innerText =
  textData[currentLang].introDesc;

document.getElementById("startBtn").innerText =
  textData[currentLang].startBtn;

document.getElementById("voiceGuideBtn").innerText =
  textData[currentLang].voiceGuideBtn;


  // Labels
  document.getElementById("ageLabel").innerText = textData[currentLang].age;
  document.getElementById("genderLabel").innerText = textData[currentLang].gender;
  document.getElementById("categoryLabel").innerText = textData[currentLang].category;
  document.getElementById("areaLabel").innerText = textData[currentLang].area;
  document.getElementById("disabilityLabel").innerText = textData[currentLang].disability;

  // 🔥 OPTIONS (THIS FIXES YOUR ISSUE)
  updateSelect("gender", optionData.gender[currentLang]);
  updateSelect("category", optionData.category[currentLang]);
  updateSelect("area", optionData.area[currentLang]);
  updateSelect("age", optionData.age[currentLang]);
  updateSelect("disability", optionData.disability[currentLang]);

  renderSchemes();
  // 🔊 If results page is open, update voice
  if (lastMatchedSchemes.length > 0) {
    lastVoiceMessage = buildSchemesVoiceMessage();
  }
  // 🔁 Re-render schemes if showing all schemes
if (showingAllSchemes) {
  const allSchemes = Object.keys(schemesData);
  document.getElementById("results").innerHTML =
    allSchemes.map(schemeCard).join("");
}

}

/*************************
 NAVIGATION
*************************/
function showForm() {
  document.getElementById("introCard").style.display = "none";
  document.getElementById("formCard").style.display = "block";
}

/*************************
 SCHEME CARD
*************************/

function schemeCard(key) {
  const scheme = schemesData[key];
  const schemeText = scheme.desc[currentLang];

  return `
    <div class="scheme-card">

      <img src="${scheme.image}" class="scheme-img" alt="${scheme.name[currentLang]}">

      <div class="scheme-header">
        <h3>${scheme.name[currentLang]}</h3>

        <button 
          class="speak-btn" 
          onclick="speakScheme('${key}')"
          title="Speak scheme details">
          🔊
        </button>
      </div>

      <p>• ${schemeText.replaceAll("\n", "<br>• ")}</p>

      <a href="${scheme.link}" target="_blank">
        🔗 Know more (Official)
      </a>
      <br>

      <button class="gemini-btn" onclick="openGemini('${key}')">
        🤖 Ask Gemini
      </button>

    </div>
  `;
}

function speakScheme(key) {
  document.querySelectorAll(".speak-btn").forEach(btn =>
  btn.classList.remove("active")
);

if (!isSpeaking) {
  event?.target?.classList.add("active");
}

  // If same scheme is already speaking → STOP
  if (isSpeaking && currentlySpeakingScheme === key) {
    speechSynthesis.cancel();
    isSpeaking = false;
    currentlySpeakingScheme = null;
    return;
  }

  // Otherwise, speak this scheme
  currentlySpeakingScheme = key;

  const scheme = schemesData[key];

  let text =
    scheme.name[currentLang] + ". " +
    scheme.voice[currentLang] + ". ";

  scheme.desc[currentLang]
    .split("\n")
    .forEach(line => {
      text += line + ". ";
    });

  speakText(text);
}



function copySchemeToClipboard(key) {
  const text = `
Scheme Name: ${schemesData[key].name[currentLang]}

Scheme Details:
${schemesData[key].desc[currentLang]}
  `;

  navigator.clipboard.writeText(text);
}

async function askGemini(key) {
  const questionInput = document.getElementById(`q-${key}`);
  const answerBox = document.getElementById(`ans-${key}`);

  if (!questionInput || !questionInput.value.trim()) {
    answerBox.innerText = "Please ask a question.";
    return;
  }

  const payload = {
    schemeName: schemesData[key].name[currentLang],
    schemeInfo: schemesData[key].desc[currentLang],
    question: questionInput.value,
    language: currentLang
  };

  // Copy scheme info to clipboard automatically
  navigator.clipboard.writeText(
    `${payload.schemeName}\n\n${payload.schemeInfo}`
  );

  answerBox.innerText = "Gemini is thinking...";

  try {
    const response = await fetch("http://localhost:3000/ask-gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    answerBox.innerText = data.answer || "No response from Gemini.";

  } catch (error) {
    console.error(error);
    answerBox.innerText = "Unable to connect to Gemini AI.";
  }
}

function renderSchemes() {
  const results = document.getElementById("results");
  if (!results || lastMatchedSchemes.length === 0) return;

  results.innerHTML = lastMatchedSchemes.map(schemeCard).join("");
}


/*************************
 MAIN LOGIC
*************************/


function submitDetails() {
  
const btn = document.getElementById("startAgainBtn");
if (btn) btn.style.display = "inline-block";

showingAllSchemes = false;

  const age = document.getElementById("age").value;
if (age === "") {
  alert("Please answer all questions");
  return;
}
  lastMatchedSchemes = [];
let matched = lastMatchedSchemes;


  const gender = document.getElementById("gender").value;
  const category = document.getElementById("category").value;
  const area = document.getElementById("area").value;
  const disability = document.getElementById("disability").value;

  document.getElementById("formCard").style.display = "none";
  document.getElementById("resultCard").style.display = "block";

  if (gender === "Female") matched.push("mahalakshmi");
  if (category === "Farmer") matched.push("rythuBandhu", "rythuBima");
  if (category === "Elderly"&&disability==="Yes") matched.push("aasara");
  if (category === "Poor / Low Income") matched.push("ration", "ayushman", "janDhan");
  if (category === "Labourer" && area === "Rural") matched.push("mgnrega");
    if (category === "Student" && age === "Youth") {
    matched.push("preMatric", "pmCaresChild");
  }

  if (category === "Student" && gender !== "") {
    matched.push("divyangScholarship");
  }

  if (gender === "Male" && age !== "") {
    matched.push("pmVishwakarma");
  }

  if (gender === "Female" && age !== "") {
    matched.push("mudra");
  }

  if (category === "Labourer"&&disability==="Yes") {
    matched.push("eShram");
  }

  if (disability === "Yes") {
  matched.push(
    "divyangScholarship"
  );
}



  // ALWAYS SHOW GENERAL SCHEME
  matched.push("pmAwas");
  matched = [...new Set(matched)];

  renderSchemes();
  let voiceIntro =
    currentLang === "te" ? "మీకు ఈ పథకాలు ఉపయోగపడవచ్చు. " :
    currentLang === "hi" ? "आपके लिए ये योजनाएं उपयोगी हो सकती हैं। " :
    "These schemes may be useful for you. ";

  matched.forEach(k => voiceIntro += schemesData[k].voice[currentLang] + " ");
  lastVoiceMessage = buildSchemesVoiceMessage();
speakText(lastVoiceMessage);

  
}

function buildSchemesVoiceMessage() {
  let msg =
    currentLang === "te"
      ? "మీకు ఈ పథకాలు ఉపయోగపడవచ్చు. "
      : currentLang === "hi"
      ? "आपके लिए ये योजनाएं उपयोगी हो सकती हैं। "
      : "These schemes may be useful for you. ";

  lastMatchedSchemes.forEach(key => {
    msg += schemesData[key].voice[currentLang] + " ";
  });

  return msg;
}


/*************************
 VOICE INPUT
*************************/
function startVoice(field) {
  if (!("webkitSpeechRecognition" in window)) {
    alert("Voice input supported only in Chrome");
    return;
  }

  const recognition = new webkitSpeechRecognition();

  recognition.lang =
    currentLang === "te" ? "te-IN" :
    currentLang === "hi" ? "hi-IN" :
    "en-IN";

  recognition.start();

  recognition.onresult = event => {
    const spokenText = event.results[0][0].transcript.toLowerCase();

    // ---------- GENDER ----------
    if (field === "gender") {
      if (
        spokenText.includes("female") ||
        spokenText.includes("స్త్రీ") ||
        spokenText.includes("महिला")
      ) {
        document.getElementById("gender").value = "Female";
      } else if (
        spokenText.includes("male") ||
        spokenText.includes("పురుషుడు") ||
        spokenText.includes("पुरुष")
      ) {
        document.getElementById("gender").value = "Male";
      }
    }

    // ---------- CATEGORY ----------
    if (field === "category") {
      if (
        spokenText.includes("student") ||
        spokenText.includes("విద్యార్థి") ||
        spokenText.includes("छात्र")
      ) {
        document.getElementById("category").value = "Student";
      } else if (
        spokenText.includes("farmer") ||
        spokenText.includes("రైతు") ||
        spokenText.includes("किसान")
      ) {
        document.getElementById("category").value = "Farmer";
      } else if (
        spokenText.includes("labour") ||
        spokenText.includes("worker") ||
        spokenText.includes("కార్మికుడు") ||
        spokenText.includes("मज़दूर")
      ) {
        document.getElementById("category").value = "Labourer";
      } else if (
        spokenText.includes("elder") ||
        spokenText.includes("వృద్ధ") ||
        spokenText.includes("वरिष्ठ")
      ) {
        document.getElementById("category").value = "Elderly";
      } else if (
        spokenText.includes("poor") ||
        spokenText.includes("పేద") ||
        spokenText.includes("गरीब")
      ) {
        document.getElementById("category").value = "Poor / Low Income";
      }
    }

    // ---------- AREA ----------
    if (field === "area") {
      if (
        spokenText.includes("rural") ||
        spokenText.includes("గ్రామీణ") ||
        spokenText.includes("ग्रामीण")
      ) {
        document.getElementById("area").value = "Rural";
      } else if (
        spokenText.includes("urban") ||
        spokenText.includes("పట్టణ") ||
        spokenText.includes("शहरी")
      ) {
        document.getElementById("area").value = "Urban";
      }
    }

    // ---------- AGE ----------
    if (field === "age") {
      if (
        spokenText.includes("youth") ||
        spokenText.includes("యువ") ||
        spokenText.includes("युवा")
      ) {
        document.getElementById("age").value = "Youth";
      } else if (
        spokenText.includes("adult") ||
        spokenText.includes("ప్రাপ্ত") ||
        spokenText.includes("वयस्क")
      ) {
        document.getElementById("age").value = "Adult";
      } else if (
        spokenText.includes("senior") ||
        spokenText.includes("వృద్ధ") ||
        spokenText.includes("वरिष्ठ")
      ) {
        document.getElementById("age").value = "Senior";
      }
    }

    // ---------- DISABILITY ----------
    if (field === "disability") {
      if (
        spokenText.includes("yes") ||
        spokenText.includes("అవును") ||
        spokenText.includes("हाँ")
      ) {
        document.getElementById("disability").value = "Yes";
      } else if (
        spokenText.includes("no") ||
        spokenText.includes("కాదు") ||
        spokenText.includes("नहीं")
      ) {
        document.getElementById("disability").value = "No";
      }
    }
  };
}

/*************************
 VOICE OUTPUT
*************************/
function speakText(text) {
  if (!("speechSynthesis" in window)) return;

  speechSynthesis.cancel(); // stop any ongoing voice

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang =
    currentLang === "te" ? "te-IN" :
    currentLang === "hi" ? "hi-IN" :
    "en-IN";

  utterance.rate = 0.85;

  isSpeaking = true;

  utterance.onend = () => {
    isSpeaking = false;
    currentlySpeakingScheme = null;
  };

  speechSynthesis.speak(utterance);
}


function startGuideVoice() {
  let msg =
    currentLang === "te"
      ? "ప్రశ్నలకు సమాధానం ఇవ్వండి. మీరు మాట్లాడి కూడా ఎంపిక చేయవచ్చు."
      : currentLang === "hi"
      ? "कृपया सवालों के जवाब दें। आप बोलकर भी विकल्प चुन सकते हैं।"
      : "Click on Start button above then Please answer the questions. You can also speak to select options.";

  speakText(msg);
}


function stopVoice() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

function startSchemesVoice() {
  if (showingAllSchemes) {
    let msg =
      currentLang === "te"
        ? "ఇవి అందుబాటులో ఉన్న అన్ని సంక్షేమ పథకాలు. మీరు ఏదైనా పథకం ఎంచుకుని తెలుసుకోవచ్చు."
        : currentLang === "hi"
        ? "ये सभी उपलब्ध योजनाएं हैं। आप किसी भी योजना को चुन सकते हैं।"
        : "These are all available welfare schemes. You can select any scheme to know more.";

    speakText(msg);
    return;
  }

  if (lastVoiceMessage && lastVoiceMessage.length > 0) {
    speakText(lastVoiceMessage);
  } else {
    let msg =
      currentLang === "te"
        ? "ముందుగా మీ వివరాలు నమోదు చేయండి."
        : currentLang === "hi"
        ? "कृपया पहले विवरण भरें।"
        : "Please submit your details first.";

    speakText(msg);
  }
}


function openGemini(key) {
  const scheme = schemesData[key];

  const textToCopy = `
Scheme Name:
${scheme.name[currentLang]}

Scheme Details:
${scheme.desc[currentLang]}

Please explain eligibility, benefits, and how to apply in simple language.
  `;

  navigator.clipboard.writeText(textToCopy).then(() => {
    alert("Scheme details copied! Paste it in Gemini and ask your question.");
    window.open("https://gemini.google.com/", "_blank");
  });
}

window.onload = () => {
  changeLanguage();
};

function showAllSchemes() {
  showingAllSchemes = true;

  document.getElementById("introCard").style.display = "none";
  document.getElementById("formCard").style.display = "none";
  document.getElementById("resultCard").style.display = "block";

  const allSchemes = Object.keys(schemesData);
  document.getElementById("results").innerHTML =
    allSchemes.map(schemeCard).join("");

  let msg =
    currentLang === "te"
      ? "ఇవి అందుబాటులో ఉన్న అన్ని సంక్షేమ పథకాలు."
      : currentLang === "hi"
      ? "ये सभी उपलब्ध योजनाएं हैं।"
      : "These are all available welfare schemes.";

  lastVoiceMessage = msg;
  speakText(msg);
}
