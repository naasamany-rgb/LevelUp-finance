
export type AssetType = 'cash' | 'savings' | 'investments';
export type LiabilityType = 'credit_card' | 'loan' | 'other';

export interface FinancialData {
  income: number;
  assets: {
    cash: number;
    savings: number;
    investments: number;
  };
  liabilities: {
    credit_card: number;
    loan: number;
    other: number;
  };
}

export interface HistoryPoint {
  date: string;
  netWorth: number;
}

export interface MoneySystem {
  id: string;
  name: string;
  score: number;
  status: 'green' | 'yellow' | 'red';
  explanation: string;
  recommendation: string;
}

export interface UserProfile {
  name: string;
  streak: number;
  badges: string[];
  points: number;
}
