export type Language = 'en' | 'hi' | 'kn';

export const LANGUAGES: { code: Language; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'kn', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ' },
];

type TranslationKeys = {
  // Nav & Auth
  appName: string;
  login: string;
  register: string;
  logout: string;
  email: string;
  password: string;
  displayName: string;
  selectLanguage: string;
  noAccount: string;
  hasAccount: string;
  loginSubtitle: string;
  registerSubtitle: string;

  // Hero
  heroSubtitle: string;
  heroMeta: string;

  // Form
  farmData: string;
  cropType: string;
  soilType: string;
  soilPH: string;
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  temperature: string;
  humidity: string;
  rainfall: string;
  farmArea: string;
  irrigationType: string;
  season: string;
  runAnalysis: string;
  analyzing: string;

  // Dashboard
  riskScore: string;
  estimatedYield: string;
  diseaseRisks: string;
  modelConfidence: string;
  lowRisk: string;
  mediumRisk: string;
  highRisk: string;
  noneDetected: string;
  weightedScore: string;

  // Advisory
  advisoryTitle: string;
  action: string;

  // Feature Chart
  featureImportance: string;

  // History
  history: string;
  predictionHistory: string;
  noHistory: string;
  viewHistory: string;
  back: string;
  date: string;
  crop: string;
  risk: string;
  yield: string;
  deleteEntry: string;

  // Footer
  footerText: string;

  // Advisory categories & titles (for translation)
  tempStressAlert: string;
  soilPHAdjustment: string;
  lowNitrogen: string;
  insufficientRainfall: string;
  riskDetected: string;
  conditionsFavorable: string;
  optimalHarvest: string;

  // Crop names
  rice: string;
  wheat: string;
  maize: string;
  cotton: string;
  sugarcane: string;
  soybean: string;

  // Soil types
  loamy: string;
  clay: string;
  sandy: string;
  silt: string;
  peat: string;
  chalky: string;

  // Irrigation
  rainfed: string;
  flood: string;
  sprinkler: string;
  drip: string;

  // Seasons
  kharif: string;
  rabi: string;
  zaid: string;

  // Yield classes
  excellent: string;
  good: string;
  average: string;
  poor: string;

  // Profile
  profile: string;
  saveProfile: string;
  saved: string;
};

const translations: Record<Language, TranslationKeys> = {
  en: {
    appName: 'AgriSense AI',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    email: 'Email',
    password: 'Password',
    displayName: 'Display Name',
    selectLanguage: 'Language',
    noAccount: "Don't have an account?",
    hasAccount: 'Already have an account?',
    loginSubtitle: 'Sign in to your farming dashboard',
    registerSubtitle: 'Create your farming account',

    heroSubtitle: 'Smart Farming Advisory & Crop Decision Support System',
    heroMeta: 'Offline-Ready • Seed: 42 • Rule-Based ML Engine',

    farmData: 'Farm & Environmental Data',
    cropType: 'Crop Type',
    soilType: 'Soil Type',
    soilPH: 'Soil pH',
    nitrogen: 'Nitrogen (kg/ha)',
    phosphorus: 'Phosphorus (kg/ha)',
    potassium: 'Potassium (kg/ha)',
    temperature: 'Temperature (°C)',
    humidity: 'Humidity (%)',
    rainfall: 'Rainfall (mm)',
    farmArea: 'Farm Area (hectares)',
    irrigationType: 'Irrigation Type',
    season: 'Season',
    runAnalysis: '🌾 Run Crop Risk Analysis',
    analyzing: 'Analyzing...',

    riskScore: 'Risk Score',
    estimatedYield: 'Estimated Yield',
    diseaseRisks: 'Disease Risks',
    modelConfidence: 'Model Confidence',
    lowRisk: 'Low Risk',
    mediumRisk: 'Medium Risk',
    highRisk: 'High Risk',
    noneDetected: 'None detected',
    weightedScore: 'Weighted ensemble score',

    advisoryTitle: '📋 SOP & Advisory Recommendations',
    action: 'ACTION',

    featureImportance: '📊 Feature Importance (Explainability)',

    history: 'History',
    predictionHistory: 'Prediction History',
    noHistory: 'No predictions yet. Run your first analysis!',
    viewHistory: 'View History',
    back: 'Back',
    date: 'Date',
    crop: 'Crop',
    risk: 'Risk',
    yield: 'Yield',
    deleteEntry: 'Delete',

    footerText: 'AgriSense AI — Hackathon Submission • Deterministic Seed: 42 • No Internet Required',

    tempStressAlert: 'Temperature Stress Alert',
    soilPHAdjustment: 'Soil pH Adjustment Needed',
    lowNitrogen: 'Low Nitrogen Levels',
    insufficientRainfall: 'Insufficient Rainfall',
    riskDetected: 'Risk Detected',
    conditionsFavorable: 'Conditions Look Favorable',
    optimalHarvest: 'Optimal Harvest Window',

    rice: 'Rice', wheat: 'Wheat', maize: 'Maize', cotton: 'Cotton', sugarcane: 'Sugarcane', soybean: 'Soybean',
    loamy: 'Loamy', clay: 'Clay', sandy: 'Sandy', silt: 'Silt', peat: 'Peat', chalky: 'Chalky',
    rainfed: 'Rainfed', flood: 'Flood', sprinkler: 'Sprinkler', drip: 'Drip',
    kharif: 'Kharif', rabi: 'Rabi', zaid: 'Zaid',
    excellent: 'Excellent', good: 'Good', average: 'Average', poor: 'Poor',

    profile: 'Profile',
    saveProfile: 'Save',
    saved: 'Saved!',
  },

  hi: {
    appName: 'एग्रीसेंस AI',
    login: 'लॉगिन',
    register: 'रजिस्टर',
    logout: 'लॉगआउट',
    email: 'ईमेल',
    password: 'पासवर्ड',
    displayName: 'नाम',
    selectLanguage: 'भाषा',
    noAccount: 'खाता नहीं है?',
    hasAccount: 'पहले से खाता है?',
    loginSubtitle: 'अपने कृषि डैशबोर्ड में लॉगिन करें',
    registerSubtitle: 'अपना कृषि खाता बनाएं',

    heroSubtitle: 'स्मार्ट कृषि सलाह और फसल निर्णय सहायता प्रणाली',
    heroMeta: 'ऑफ़लाइन-तैयार • बीज: 42 • नियम-आधारित ML इंजन',

    farmData: 'खेत और पर्यावरण डेटा',
    cropType: 'फसल प्रकार',
    soilType: 'मिट्टी का प्रकार',
    soilPH: 'मिट्टी का pH',
    nitrogen: 'नाइट्रोजन (kg/ha)',
    phosphorus: 'फास्फोरस (kg/ha)',
    potassium: 'पोटैशियम (kg/ha)',
    temperature: 'तापमान (°C)',
    humidity: 'नमी (%)',
    rainfall: 'वर्षा (mm)',
    farmArea: 'खेत का क्षेत्रफल (हेक्टेयर)',
    irrigationType: 'सिंचाई प्रकार',
    season: 'मौसम',
    runAnalysis: '🌾 फसल जोखिम विश्लेषण चलाएं',
    analyzing: 'विश्लेषण हो रहा है...',

    riskScore: 'जोखिम स्कोर',
    estimatedYield: 'अनुमानित उपज',
    diseaseRisks: 'रोग जोखिम',
    modelConfidence: 'मॉडल विश्वास',
    lowRisk: 'कम जोखिम',
    mediumRisk: 'मध्यम जोखिम',
    highRisk: 'उच्च जोखिम',
    noneDetected: 'कोई नहीं पाया गया',
    weightedScore: 'भारित समग्र स्कोर',

    advisoryTitle: '📋 SOP और सलाह सिफारिशें',
    action: 'कार्रवाई',

    featureImportance: '📊 सुविधा महत्व (व्याख्या)',

    history: 'इतिहास',
    predictionHistory: 'भविष्यवाणी इतिहास',
    noHistory: 'अभी तक कोई भविष्यवाणी नहीं। अपना पहला विश्लेषण चलाएं!',
    viewHistory: 'इतिहास देखें',
    back: 'वापस',
    date: 'दिनांक',
    crop: 'फसल',
    risk: 'जोखिम',
    yield: 'उपज',
    deleteEntry: 'हटाएं',

    footerText: 'एग्रीसेंस AI — हैकाथॉन सबमिशन • निर्धारित बीज: 42 • इंटरनेट आवश्यक नहीं',

    tempStressAlert: 'तापमान तनाव चेतावनी',
    soilPHAdjustment: 'मिट्टी pH समायोजन आवश्यक',
    lowNitrogen: 'नाइट्रोजन का निम्न स्तर',
    insufficientRainfall: 'अपर्याप्त वर्षा',
    riskDetected: 'जोखिम पाया गया',
    conditionsFavorable: 'स्थितियां अनुकूल हैं',
    optimalHarvest: 'इष्टतम कटाई का समय',

    rice: 'चावल', wheat: 'गेहूं', maize: 'मक्का', cotton: 'कपास', sugarcane: 'गन्ना', soybean: 'सोयाबीन',
    loamy: 'दोमट', clay: 'चिकनी मिट्टी', sandy: 'रेतीली', silt: 'गाद', peat: 'पीट', chalky: 'चूनेदार',
    rainfed: 'वर्षा आधारित', flood: 'बाढ़', sprinkler: 'स्प्रिंकलर', drip: 'ड्रिप',
    kharif: 'खरीफ', rabi: 'रबी', zaid: 'जायद',
    excellent: 'उत्कृष्ट', good: 'अच्छा', average: 'औसत', poor: 'खराब',

    profile: 'प्रोफ़ाइल',
    saveProfile: 'सहेजें',
    saved: 'सहेजा गया!',
  },

  kn: {
    appName: 'ಅಗ್ರಿಸೆನ್ಸ್ AI',
    login: 'ಲಾಗಿನ್',
    register: 'ನೋಂದಣಿ',
    logout: 'ಲಾಗ್ಔಟ್',
    email: 'ಇಮೇಲ್',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    displayName: 'ಹೆಸರು',
    selectLanguage: 'ಭಾಷೆ',
    noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ?',
    hasAccount: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆ?',
    loginSubtitle: 'ನಿಮ್ಮ ಕೃಷಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಲಾಗಿನ್ ಮಾಡಿ',
    registerSubtitle: 'ನಿಮ್ಮ ಕೃಷಿ ಖಾತೆಯನ್ನು ರಚಿಸಿ',

    heroSubtitle: 'ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸಲಹೆ ಮತ್ತು ಬೆಳೆ ನಿರ್ಧಾರ ಬೆಂಬಲ ವ್ಯವಸ್ಥೆ',
    heroMeta: 'ಆಫ್‌ಲೈನ್-ಸಿದ್ಧ • ಬೀಜ: 42 • ನಿಯಮ-ಆಧಾರಿತ ML ಎಂಜಿನ್',

    farmData: 'ಹೊಲ ಮತ್ತು ಪರಿಸರ ಡೇಟಾ',
    cropType: 'ಬೆಳೆ ಪ್ರಕಾರ',
    soilType: 'ಮಣ್ಣಿನ ಪ್ರಕಾರ',
    soilPH: 'ಮಣ್ಣಿನ pH',
    nitrogen: 'ಸಾರಜನಕ (kg/ha)',
    phosphorus: 'ರಂಜಕ (kg/ha)',
    potassium: 'ಪೊಟ್ಯಾಷಿಯಂ (kg/ha)',
    temperature: 'ತಾಪಮಾನ (°C)',
    humidity: 'ತೇವಾಂಶ (%)',
    rainfall: 'ಮಳೆ (mm)',
    farmArea: 'ಹೊಲದ ವಿಸ್ತೀರ್ಣ (ಹೆಕ್ಟೇರ್)',
    irrigationType: 'ನೀರಾವರಿ ಪ್ರಕಾರ',
    season: 'ಋತು',
    runAnalysis: '🌾 ಬೆಳೆ ಅಪಾಯ ವಿಶ್ಲೇಷಣೆ ನಡೆಸಿ',
    analyzing: 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',

    riskScore: 'ಅಪಾಯ ಸ್ಕೋರ್',
    estimatedYield: 'ಅಂದಾಜು ಇಳುವರಿ',
    diseaseRisks: 'ರೋಗ ಅಪಾಯಗಳು',
    modelConfidence: 'ಮಾಡೆಲ್ ವಿಶ್ವಾಸ',
    lowRisk: 'ಕಡಿಮೆ ಅಪಾಯ',
    mediumRisk: 'ಮಧ್ಯಮ ಅಪಾಯ',
    highRisk: 'ಹೆಚ್ಚಿನ ಅಪಾಯ',
    noneDetected: 'ಯಾವುದೂ ಕಂಡುಬಂದಿಲ್ಲ',
    weightedScore: 'ಭಾರಿತ ಸಮಗ್ರ ಸ್ಕೋರ್',

    advisoryTitle: '📋 SOP ಮತ್ತು ಸಲಹೆ ಶಿಫಾರಸುಗಳು',
    action: 'ಕ್ರಮ',

    featureImportance: '📊 ವೈಶಿಷ್ಟ್ಯ ಪ್ರಾಮುಖ್ಯತೆ (ವಿವರಣೆ)',

    history: 'ಇತಿಹಾಸ',
    predictionHistory: 'ಮುನ್ಸೂಚನೆ ಇತಿಹಾಸ',
    noHistory: 'ಇನ್ನೂ ಯಾವುದೇ ಮುನ್ಸೂಚನೆಗಳಿಲ್ಲ. ನಿಮ್ಮ ಮೊದಲ ವಿಶ್ಲೇಷಣೆ ನಡೆಸಿ!',
    viewHistory: 'ಇತಿಹಾಸ ನೋಡಿ',
    back: 'ಹಿಂದೆ',
    date: 'ದಿನಾಂಕ',
    crop: 'ಬೆಳೆ',
    risk: 'ಅಪಾಯ',
    yield: 'ಇಳುವರಿ',
    deleteEntry: 'ಅಳಿಸಿ',

    footerText: 'ಅಗ್ರಿಸೆನ್ಸ್ AI — ಹ್ಯಾಕಥಾನ್ ಸಲ್ಲಿಕೆ • ನಿರ್ಣಾಯಕ ಬೀಜ: 42 • ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿಲ್ಲ',

    tempStressAlert: 'ತಾಪಮಾನ ಒತ್ತಡ ಎಚ್ಚರಿಕೆ',
    soilPHAdjustment: 'ಮಣ್ಣಿನ pH ಹೊಂದಾಣಿಕೆ ಅಗತ್ಯ',
    lowNitrogen: 'ಕಡಿಮೆ ಸಾರಜನಕ ಮಟ್ಟ',
    insufficientRainfall: 'ಅಸಮರ್ಪಕ ಮಳೆ',
    riskDetected: 'ಅಪಾಯ ಪತ್ತೆಯಾಗಿದೆ',
    conditionsFavorable: 'ಪರಿಸ್ಥಿತಿಗಳು ಅನುಕೂಲಕರ',
    optimalHarvest: 'ಅತ್ಯುತ್ತಮ ಕೊಯ್ಲು ಸಮಯ',

    rice: 'ಅಕ್ಕಿ', wheat: 'ಗೋಧಿ', maize: 'ಮೆಕ್ಕೆಜೋಳ', cotton: 'ಹತ್ತಿ', sugarcane: 'ಕಬ್ಬು', soybean: 'ಸೋಯಾಬೀನ್',
    loamy: 'ದೋಮಟ್', clay: 'ಜೇಡಿಮಣ್ಣು', sandy: 'ಮರಳು', silt: 'ಹೂಳು', peat: 'ಪೀಟ್', chalky: 'ಸುಣ್ಣದ',
    rainfed: 'ಮಳೆ ಆಧಾರಿತ', flood: 'ಪ್ರವಾಹ', sprinkler: 'ಸ್ಪ್ರಿಂಕ್ಲರ್', drip: 'ಹನಿ',
    kharif: 'ಖಾರಿಫ್', rabi: 'ರಬಿ', zaid: 'ಝೈದ್',
    excellent: 'ಅತ್ಯುತ್ತಮ', good: 'ಒಳ್ಳೆಯ', average: 'ಸರಾಸರಿ', poor: 'ಕಳಪೆ',

    profile: 'ಪ್ರೊಫೈಲ್',
    saveProfile: 'ಉಳಿಸಿ',
    saved: 'ಉಳಿಸಲಾಗಿದೆ!',
  },
};

export function t(key: keyof TranslationKeys, lang: Language = 'en'): string {
  return translations[lang]?.[key] ?? translations.en[key] ?? key;
}

// Translate advisory text offline
const advisoryTranslations: Record<Language, Record<string, string>> = {
  en: {},
  hi: {
    'Consider mulching, shade nets, or shifting planting schedule.': 'मल्चिंग, शेड नेट या रोपण कार्यक्रम बदलने पर विचार करें।',
    'Use row covers or cold-tolerant varieties.': 'पंक्ति आवरण या ठंड सहन करने वाली किस्मों का उपयोग करें।',
    'Apply agricultural lime (2-4 tonnes/ha) to raise pH.': 'pH बढ़ाने के लिए कृषि चूना (2-4 टन/हेक्टेयर) डालें।',
    'Apply elemental sulfur or gypsum to lower pH.': 'pH कम करने के लिए सल्फर या जिप्सम डालें।',
    'Apply urea (46-0-0) at 100-150 kg/ha or use organic compost.': 'यूरिया (46-0-0) 100-150 kg/ha डालें या जैविक खाद का उपयोग करें।',
    'Increase irrigation frequency. Consider drip irrigation for water efficiency.': 'सिंचाई बढ़ाएं। पानी बचत के लिए ड्रिप सिंचाई पर विचार करें।',
    'Scout fields regularly. Apply recommended fungicide/pesticide preventatively.': 'खेतों का नियमित निरीक्षण करें। अनुशंसित कवकनाशी/कीटनाशक रोकथाम के लिए डालें।',
    'Continue regular monitoring and maintenance schedule.': 'नियमित निगरानी और रखरखाव जारी रखें।',
    'Plan harvest logistics and storage in advance for maximum output.': 'अधिकतम उत्पादन के लिए कटाई और भंडारण की योजना पहले से बनाएं।',
  },
  kn: {
    'Consider mulching, shade nets, or shifting planting schedule.': 'ಮಲ್ಚಿಂಗ್, ನೆರಳು ಬಲೆ, ಅಥಎ ನಾಟಿ ವೇಳಾಪಟ್ಟಿ ಬದಲಾಯಿಸುವುದನ್ನು ಪರಿಗಣಿಸಿ.',
    'Use row covers or cold-tolerant varieties.': 'ಸಾಲಿನ ಹೊದಿಕೆ ಅಥವಾ ಶೀತ ಸಹಿಷ್ಣು ತಳಿಗಳನ್ನು ಬಳಸಿ.',
    'Apply agricultural lime (2-4 tonnes/ha) to raise pH.': 'pH ಹೆಚ್ಚಿಸಲು ಕೃಷಿ ಸುಣ್ಣ (2-4 ಟನ್/ಹೆ) ಹಾಕಿ.',
    'Apply elemental sulfur or gypsum to lower pH.': 'pH ಕಡಿಮೆ ಮಾಡಲು ಗಂಧಕ ಅಥವಾ ಜಿಪ್ಸಂ ಹಾಕಿ.',
    'Apply urea (46-0-0) at 100-150 kg/ha or use organic compost.': 'ಯೂರಿಯಾ (46-0-0) 100-150 kg/ha ಹಾಕಿ ಅಥವಾ ಸಾವಯವ ಗೊಬ್ಬರ ಬಳಸಿ.',
    'Increase irrigation frequency. Consider drip irrigation for water efficiency.': 'ನೀರಾವರಿ ಹೆಚ್ಚಿಸಿ. ನೀರಿನ ದಕ್ಷತೆಗೆ ಹನಿ ನೀರಾವರಿ ಪರಿಗಣಿಸಿ.',
    'Scout fields regularly. Apply recommended fungicide/pesticide preventatively.': 'ಹೊಲಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ. ಶಿಫಾರಸು ಮಾಡಿದ ಶಿಲೀಂಧ್ರನಾಶಕ/ಕೀಟನಾಶಕ ಹಾಕಿ.',
    'Continue regular monitoring and maintenance schedule.': 'ನಿಯಮಿತ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ನಿರ್ವಹಣೆ ಮುಂದುವರಿಸಿ.',
    'Plan harvest logistics and storage in advance for maximum output.': 'ಗರಿಷ್ಠ ಉತ್ಪಾದನೆಗಾಗಿ ಕೊಯ್ಲು ಮತ್ತು ಶೇಖರಣೆ ಮೊದಲೇ ಯೋಜಿಸಿ.',
  },
};

export function translateAdvisoryAction(action: string, lang: Language): string {
  if (lang === 'en') return action;
  return advisoryTranslations[lang]?.[action] ?? action;
}
