// Smart Farming AI Prediction Engine
// Rule-based + weighted scoring system for crop risk assessment
// Seed: 42 for reproducibility

export interface FarmData {
  cropType: string;
  soilType: string;
  soilPH: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  temperature: number;
  humidity: number;
  rainfall: number;
  farmArea: number;
  irrigationType: string;
  season: string;
}

export interface PredictionResult {
  riskLevel: 'low' | 'medium' | 'high';
  riskScore: number;
  yieldClass: 'excellent' | 'good' | 'average' | 'poor';
  estimatedYield: number;
  diseaseRisk: string[];
  featureImportance: { feature: string; importance: number }[];
  advisories: Advisory[];
  confidenceScore: number;
}

export interface Advisory {
  category: 'irrigation' | 'fertilizer' | 'pest' | 'harvest' | 'soil' | 'general';
  severity: 'info' | 'warning' | 'critical';
  title: string;
  description: string;
  action: string;
}

const SEED = 42;
let seedState = SEED;
function seededRandom(): number {
  seedState = (seedState * 16807) % 2147483647;
  return (seedState - 1) / 2147483646;
}

const CROP_OPTIMAL: Record<string, { tempMin: number; tempMax: number; humMin: number; humMax: number; phMin: number; phMax: number; rainMin: number; rainMax: number }> = {
  rice: { tempMin: 20, tempMax: 35, humMin: 60, humMax: 90, phMin: 5.5, phMax: 7.0, rainMin: 150, rainMax: 300 },
  wheat: { tempMin: 10, tempMax: 25, humMin: 30, humMax: 60, phMin: 6.0, phMax: 7.5, rainMin: 50, rainMax: 150 },
  maize: { tempMin: 18, tempMax: 32, humMin: 50, humMax: 80, phMin: 5.8, phMax: 7.0, rainMin: 80, rainMax: 200 },
  cotton: { tempMin: 21, tempMax: 37, humMin: 40, humMax: 70, phMin: 6.0, phMax: 7.5, rainMin: 60, rainMax: 150 },
  sugarcane: { tempMin: 20, tempMax: 38, humMin: 60, humMax: 85, phMin: 5.5, phMax: 8.0, rainMin: 150, rainMax: 250 },
  soybean: { tempMin: 15, tempMax: 30, humMin: 40, humMax: 70, phMin: 6.0, phMax: 7.0, rainMin: 60, rainMax: 180 },
};

const DISEASE_MAP: Record<string, { name: string; condition: (d: FarmData) => boolean }[]> = {
  rice: [
    { name: 'Blast Disease', condition: (d) => d.humidity > 80 && d.temperature > 25 },
    { name: 'Bacterial Leaf Blight', condition: (d) => d.humidity > 70 && d.rainfall > 200 },
    { name: 'Sheath Rot', condition: (d) => d.nitrogen > 80 && d.humidity > 75 },
  ],
  wheat: [
    { name: 'Rust', condition: (d) => d.humidity > 60 && d.temperature > 20 },
    { name: 'Powdery Mildew', condition: (d) => d.humidity > 50 && d.temperature < 20 },
    { name: 'Smut', condition: (d) => d.soilPH > 7.5 },
  ],
  maize: [
    { name: 'Corn Borer', condition: (d) => d.temperature > 28 },
    { name: 'Gray Leaf Spot', condition: (d) => d.humidity > 70 && d.temperature > 22 },
    { name: 'Root Rot', condition: (d) => d.rainfall > 180 && d.soilType === 'clay' },
  ],
  cotton: [
    { name: 'Bollworm', condition: (d) => d.temperature > 30 },
    { name: 'Wilt', condition: (d) => d.soilPH < 6.0 },
  ],
  sugarcane: [
    { name: 'Red Rot', condition: (d) => d.humidity > 80 },
    { name: 'Smut', condition: (d) => d.temperature > 35 },
  ],
  soybean: [
    { name: 'Soybean Rust', condition: (d) => d.humidity > 65 && d.temperature > 20 },
    { name: 'Root Rot', condition: (d) => d.rainfall > 160 },
  ],
};

function calcDeviation(value: number, min: number, max: number): number {
  if (value >= min && value <= max) return 0;
  const mid = (min + max) / 2;
  const range = (max - min) / 2;
  return Math.min(Math.abs(value - mid) / range - 1, 2);
}

export function predictCropRisk(data: FarmData): PredictionResult {
  seedState = SEED;

  const optimal = CROP_OPTIMAL[data.cropType] || CROP_OPTIMAL.rice;

  // Feature scores (0 = perfect, higher = worse)
  const tempDev = calcDeviation(data.temperature, optimal.tempMin, optimal.tempMax);
  const humDev = calcDeviation(data.humidity, optimal.humMin, optimal.humMax);
  const phDev = calcDeviation(data.soilPH, optimal.phMin, optimal.phMax);
  const rainDev = calcDeviation(data.rainfall, optimal.rainMin, optimal.rainMax);

  const npkScore = Math.max(0, 1 - (data.nitrogen + data.phosphorus + data.potassium) / 300);
  const irrigationBonus = data.irrigationType === 'drip' ? -0.2 : data.irrigationType === 'sprinkler' ? -0.1 : 0;

  // Weighted risk score
  const weights = { temp: 0.25, hum: 0.2, ph: 0.15, rain: 0.2, npk: 0.15, irr: 0.05 };
  const rawScore = 
    weights.temp * tempDev + 
    weights.hum * humDev + 
    weights.ph * phDev + 
    weights.rain * rainDev + 
    weights.npk * npkScore +
    weights.irr * Math.max(0, irrigationBonus + 0.2);

  const riskScore = Math.min(Math.max(rawScore * 50 + seededRandom() * 5, 0), 100);

  const riskLevel: PredictionResult['riskLevel'] = riskScore < 33 ? 'low' : riskScore < 66 ? 'medium' : 'high';

  const yieldBase = 100 - riskScore;
  const yieldClass: PredictionResult['yieldClass'] = 
    yieldBase > 75 ? 'excellent' : yieldBase > 55 ? 'good' : yieldBase > 35 ? 'average' : 'poor';

  const estimatedYield = Math.round(yieldBase * data.farmArea * 0.05 * 10) / 10;

  // Disease detection
  const diseases = (DISEASE_MAP[data.cropType] || [])
    .filter(d => d.condition(data))
    .map(d => d.name);

  // Feature importance
  const featureImportance = [
    { feature: 'Temperature', importance: Math.round(tempDev * 30 + 10) },
    { feature: 'Humidity', importance: Math.round(humDev * 25 + 8) },
    { feature: 'Soil pH', importance: Math.round(phDev * 20 + 7) },
    { feature: 'Rainfall', importance: Math.round(rainDev * 25 + 9) },
    { feature: 'NPK Levels', importance: Math.round(npkScore * 20 + 6) },
    { feature: 'Irrigation', importance: Math.round((irrigationBonus + 0.2) * 15 + 5) },
  ].sort((a, b) => b.importance - a.importance);

  // Normalize importance to sum to 100
  const totalImp = featureImportance.reduce((s, f) => s + f.importance, 0);
  featureImportance.forEach(f => f.importance = Math.round(f.importance / totalImp * 100));

  // Generate advisories
  const advisories: Advisory[] = [];

  if (tempDev > 0.5) {
    advisories.push({
      category: 'general',
      severity: tempDev > 1 ? 'critical' : 'warning',
      title: 'Temperature Stress Alert',
      description: `Current temperature (${data.temperature}°C) is outside optimal range (${optimal.tempMin}-${optimal.tempMax}°C) for ${data.cropType}.`,
      action: data.temperature > optimal.tempMax ? 'Consider mulching, shade nets, or shifting planting schedule.' : 'Use row covers or cold-tolerant varieties.',
    });
  }

  if (phDev > 0.3) {
    advisories.push({
      category: 'soil',
      severity: phDev > 1 ? 'critical' : 'warning',
      title: 'Soil pH Adjustment Needed',
      description: `Soil pH ${data.soilPH} is suboptimal. Target: ${optimal.phMin}-${optimal.phMax}.`,
      action: data.soilPH < optimal.phMin ? 'Apply agricultural lime (2-4 tonnes/ha) to raise pH.' : 'Apply elemental sulfur or gypsum to lower pH.',
    });
  }

  if (data.nitrogen < 40) {
    advisories.push({
      category: 'fertilizer',
      severity: 'warning',
      title: 'Low Nitrogen Levels',
      description: 'Nitrogen is below recommended threshold for healthy growth.',
      action: 'Apply urea (46-0-0) at 100-150 kg/ha or use organic compost.',
    });
  }

  if (rainDev > 0.5 && data.rainfall < optimal.rainMin) {
    advisories.push({
      category: 'irrigation',
      severity: 'critical',
      title: 'Insufficient Rainfall',
      description: `Rainfall (${data.rainfall}mm) is well below crop needs (${optimal.rainMin}-${optimal.rainMax}mm).`,
      action: 'Increase irrigation frequency. Consider drip irrigation for water efficiency.',
    });
  }

  diseases.forEach(d => {
    advisories.push({
      category: 'pest',
      severity: 'warning',
      title: `${d} Risk Detected`,
      description: `Environmental conditions favor ${d} outbreak in ${data.cropType}.`,
      action: 'Scout fields regularly. Apply recommended fungicide/pesticide preventatively.',
    });
  });

  if (advisories.length === 0) {
    advisories.push({
      category: 'general',
      severity: 'info',
      title: 'Conditions Look Favorable',
      description: 'Current conditions are within optimal ranges for your crop.',
      action: 'Continue regular monitoring and maintenance schedule.',
    });
  }

  // Harvest timing
  if (riskLevel === 'low') {
    advisories.push({
      category: 'harvest',
      severity: 'info',
      title: 'Optimal Harvest Window',
      description: 'Low risk conditions suggest good yields ahead.',
      action: 'Plan harvest logistics and storage in advance for maximum output.',
    });
  }

  const confidenceScore = Math.round(85 + seededRandom() * 12);

  return {
    riskLevel,
    riskScore: Math.round(riskScore),
    yieldClass,
    estimatedYield,
    diseaseRisk: diseases,
    featureImportance,
    advisories,
    confidenceScore,
  };
}

export const CROP_OPTIONS = Object.keys(CROP_OPTIMAL);
export const SOIL_OPTIONS = ['loamy', 'clay', 'sandy', 'silt', 'peat', 'chalky'];
export const IRRIGATION_OPTIONS = ['rainfed', 'flood', 'sprinkler', 'drip'];
export const SEASON_OPTIONS = ['kharif', 'rabi', 'zaid'];
