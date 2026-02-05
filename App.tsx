
import React, { useState, useEffect } from 'react';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { Layout } from './components/Layout';
import { MoneySystems } from './components/MoneySystems';
import { GrowthSimulator } from './components/GrowthSimulator';
import { FinancialData, HistoryPoint, MoneySystem, UserProfile } from './types';
import { MOCK_HISTORY } from './constants';
import { getFinancialInsights } from './services/geminiService';

const DEFAULT_SYSTEMS: MoneySystem[] = [
  { id: '1', name: 'Income', score: 40, status: 'yellow', explanation: 'You have a steady income but room to level up through side hustles.', recommendation: 'Look into one freelance skill this week.' },
  { id: '2', name: 'Spending', score: 65, status: 'green', explanation: 'You keep your expenses reasonably low.', recommendation: 'Track every coffee purchase for 7 days.' },
  { id: '3', name: 'Savings', score: 30, status: 'red', explanation: 'Your emergency fund is below the recommended 3 months.', recommendation: 'Move $50 to savings right now.' },
  { id: '4', name: 'Investing', score: 10, status: 'red', explanation: 'You have very little in assets that grow while you sleep.', recommendation: 'Open a low-cost brokerage account.' },
  { id: '5', name: 'Debt', score: 80, status: 'green', explanation: 'Your debt-to-income ratio is healthy.', recommendation: 'Pay $25 extra on your smallest loan.' },
  { id: '6', name: 'Protection', score: 20, status: 'red', explanation: 'You are vulnerable to unexpected financial shocks.', recommendation: 'Research basic renter or health insurance.' },
];

const App: React.FC = () => {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [financialData, setFinancialData] = useState<FinancialData | null>(null);
  const [systems, setSystems] = useState<MoneySystem[]>(DEFAULT_SYSTEMS);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Explorer',
    streak: 1,
    badges: ['Early Bird'],
    points: 150
  });

  const handleOnboardingComplete = async (data: FinancialData) => {
    setFinancialData(data);
    setIsOnboarded(true);
    
    // Fetch AI insights
    const aiSystems = await getFinancialInsights(data);
    if (aiSystems) {
      setSystems(aiSystems);
    }
  };

  if (!isOnboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <Layout 
      activeTab={activeTab} 
      onTabChange={setActiveTab}
      userProfile={userProfile}
    >
      {activeTab === 'dashboard' && financialData && (
        <Dashboard data={financialData} history={MOCK_HISTORY} />
      )}
      {activeTab === 'systems' && (
        <MoneySystems systems={systems} />
      )}
      {activeTab === 'simulator' && financialData && (
        <GrowthSimulator currentData={financialData} />
      )}
      {activeTab === 'profile' && (
        <div className="p-6 space-y-6">
          <div className="bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-sm">
            <div className="w-24 h-24 bg-indigo-100 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-indigo-600">
              {userProfile.name.charAt(0)}
            </div>
            <h2 className="text-2xl font-black text-gray-900">{userProfile.name}</h2>
            <p className="text-gray-500 font-medium italic">"On the path to freedom"</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <p className="text-3xl font-black text-indigo-600">{userProfile.streak}</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Day Streak</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <p className="text-3xl font-black text-indigo-600">{userProfile.badges.length}</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Badges Earned</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Milestones</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-bold">1</div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-800">First $1k Saved</p>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-indigo-600" style={{ width: '85%' }} />
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4 opacity-50">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 font-bold">2</div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-800">Debt Free</p>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-gray-400" style={{ width: '20%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
