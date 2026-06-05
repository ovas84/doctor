export type ChatMessageRole = 'user' | 'model';

export interface Message {
  id: string;
  role: ChatMessageRole;
  text: string;
  image?: string; // base64 encoded image
  medicalContext?: {
    mode: 'modern' | 'avicenna' | 'hybrid';
    topic?: string;
  };
}

export type Language = 'fa' | 'en';

export type MedicalMode = 'modern' | 'avicenna' | 'hybrid';

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string; // e.g., '8hours', 'morning', 'night'
  time: string;
  notes?: string;
  isTakenToday?: boolean;
}

export interface LabValue {
  id: string;
  name: string; // e.g., 'Glucose', 'Hemoglobin'
  symbol: string;
  value: number;
  unit: string;
  minNormal: number;
  maxNormal: number;
  category: 'blood' | 'lipid' | 'hormone' | 'vitamin';
}

export type TemperamentType = 'دم' | 'صفرا' | 'بلغم' | 'سودا' | 'unknown'; // Sanguine, Choleric, Phlegmatic, Melancholic
