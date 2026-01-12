
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  price: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface AnalyticsData {
  name: string;
  visits: number;
  conversions: number;
  revenue: number;
}
