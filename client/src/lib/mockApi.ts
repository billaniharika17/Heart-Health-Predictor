
// Mock API for Heart Disease Prediction
// Simulates a hybrid ML model (Logistic Regression + Random Forest)

export interface PredictionInput {
  age: number;
  sex: string;
  cp: string; // Chest pain type
  trestbps: number; // Resting blood pressure
  chol: number; // Cholesterol
  fbs: boolean; // Fasting blood sugar > 120 mg/dl
  restecg: string; // Resting electrocardiographic results
  thalach: number; // Maximum heart rate achieved
  exang: boolean; // Exercise induced angina
  oldpeak: number; // ST depression induced by exercise relative to rest
  slope: string; // Slope of the peak exercise ST segment
  ca: number; // Number of major vessels (0-3) colored by flourosopy
  thal: string; // 3 = normal; 6 = fixed defect; 7 = reversable defect
}

export interface PredictionResult {
  riskScore: number; // 0-100
  riskLevel: 'Low' | 'Moderate' | 'High';
  explanation: string;
  contributingFactors: string[];
  recommendations: string[];
}

export const predictHeartDisease = async (data: PredictionInput): Promise<PredictionResult> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Pseudo-random deterministic calculation based on inputs to make it feel "real"
  let score = 10; // Base risk

  if (data.age > 50) score += 20;
  if (data.sex === 'male') score += 10;
  if (data.cp !== 'typical') score += 15;
  if (data.trestbps > 140) score += 15;
  if (data.chol > 240) score += 20;
  if (data.fbs) score += 10;
  if (data.thalach < 150 && data.age < 50) score += 10;
  if (data.exang) score += 20;
  if (data.oldpeak > 2.0) score += 25;
  if (data.ca > 0) score += 15 * data.ca;

  // Add some randomness to simulate "Hybrid Ensemble Model" calibration
  score += Math.random() * 10 - 5;

  // Clamp score
  score = Math.min(Math.max(Math.round(score), 1), 99);

  let riskLevel: 'Low' | 'Moderate' | 'High' = 'Low';
  if (score > 30) riskLevel = 'Moderate';
  if (score > 60) riskLevel = 'High';

  const factors = [];
  if (data.chol > 200) factors.push("Elevated Cholesterol");
  if (data.trestbps > 130) factors.push("High Blood Pressure");
  if (data.age > 60) factors.push("Age Factor");
  if (data.exang) factors.push("Exercise Induced Angina");

  const recommendations = [
    "Consult with a cardiologist for a detailed checkup.",
    "Maintain a heart-healthy diet low in saturated fats.",
    "Aim for at least 150 minutes of moderate exercise per week."
  ];

  if (score < 30) {
    recommendations[0] = "Keep up the good work! Regular checkups are still recommended.";
  }

  return {
    riskScore: score,
    riskLevel,
    explanation: `Our Hybrid Ensemble Model (Random Forest + Gradient Boosting) estimates a ${score}% probability of heart disease presence based on the provided clinical features.`,
    contributingFactors: factors,
    recommendations
  };
};

// Mock User Storage
export interface UserProgress {
  id: string;
  date: string;
  input: PredictionInput;
  result: PredictionResult;
  note?: string;
}

export const saveProgress = (progress: UserProgress) => {
  const existing = getProgress();
  localStorage.setItem('heart_guard_progress', JSON.stringify([progress, ...existing]));
};

export const getProgress = (): UserProgress[] => {
  const data = localStorage.getItem('heart_guard_progress');
  return data ? JSON.parse(data) : [];
};
