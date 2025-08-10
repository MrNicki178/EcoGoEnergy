import { useEffect, useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { DashboardPage } from '@/pages/DashboardPage';
import { AppliancesPage } from '@/pages/AppliancesPage';
import { AnalyticsPage } from '@/pages/AnalyticsPage';
import { AlertSystem } from '@/components/AlertSystem';
import { SuggestionCard } from '@/components/SuggestionCard';
import { useAuth } from '@/context/AuthContext';

interface Appliance {
  id: string;
  name: string;
  type: string;
  powerRating: number;
  isActive: boolean;
  dailyUsage: number;
  lastUsed?: Date;
  room?: string;
  brand?: string;
}

interface Alert {
  id: string;
  type: 'warning' | 'danger';
  message: string;
  appliance: string;
  timestamp: Date;
}

interface UsageHistory { [date: string]: Record<string, number>; }

export const Dashboard = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [appliances, setAppliances] = useState<Appliance[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [usageHistory, setUsageHistory] = useState<UsageHistory>({});

  const { user } = useAuth();
  const userKey = (suffix: string) => (user ? `ecogo:${user}:${suffix}` : null);

  // Load user-specific data on login/change
  useEffect(() => {
    if (!user) return;
    try {
      const aRaw = localStorage.getItem(userKey('appliances')!);
      const loadedAppliances: Appliance[] = aRaw ? JSON.parse(aRaw).map((it: any) => ({
        ...it,
        lastUsed: it.lastUsed ? new Date(it.lastUsed) : undefined,
      })) : [];
      setAppliances(loadedAppliances);

      const alRaw = localStorage.getItem(userKey('alerts')!);
      const loadedAlerts: Alert[] = alRaw ? JSON.parse(alRaw).map((it: any) => ({
        ...it,
        timestamp: it.timestamp ? new Date(it.timestamp) : new Date(),
      })) : [];
      setAlerts(loadedAlerts);

      const uhRaw = localStorage.getItem(userKey('usageHistory')!);
      const loadedUsage: UsageHistory = uhRaw ? JSON.parse(uhRaw) : {};
      setUsageHistory(loadedUsage);
    } catch {
      setAppliances([]);
      setAlerts([]);
      setUsageHistory({});
    }
  }, [user]);

  // Persist user-specific data
  useEffect(() => {
    if (!user) return;
    localStorage.setItem(userKey('appliances')!, JSON.stringify(appliances));
  }, [appliances, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(userKey('alerts')!, JSON.stringify(alerts));
  }, [alerts, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(userKey('usageHistory')!, JSON.stringify(usageHistory));
  }, [usageHistory, user]);

  const suggestions = [
    {
      id: '1',
      title: 'Optimize Water Heater Usage',
      description: 'Consider turning off your water heater after 15 minutes to save energy.',
      potentialSavings: '₹200/month',
      category: 'heating'
    },
    {
      id: '2',
      title: 'LED Lighting Upgrade',
      description: 'Replace incandescent bulbs with LED lights for 80% energy savings.',
      potentialSavings: '₹150/month',
      category: 'lighting'
    }
  ];

  const toggleAppliance = (id: string) => {
    setAppliances(prev => prev.map(app => 
      app.id === id 
        ? { ...app, isActive: !app.isActive, lastUsed: !app.isActive ? new Date() : app.lastUsed }
        : app
    ));
  };

const addAppliance = (data: { name: string; type: string; powerRating: number; room?: string; brand?: string }) => {
  const id = Date.now().toString();
  const newApp: Appliance = {
    id,
    name: data.name,
    type: data.type,
    powerRating: data.powerRating,
    isActive: false,
    dailyUsage: 0,
    lastUsed: undefined,
    room: data.room,
    brand: data.brand,
  };
  setAppliances(prev => [newApp, ...prev]);
};

const updateDailyUsage = (id: string, hours: number) => {
  const safeHours = Math.max(0, Number.isFinite(hours) ? hours : 0);
  setAppliances(prev => prev.map(app =>
    app.id === id ? { ...app, dailyUsage: safeHours } : app
  ));
  const today = new Date().toISOString().slice(0, 10);
  setUsageHistory(prev => ({
    ...prev,
    [today]: {
      ...(prev[today] || {}),
      [id]: safeHours,
    }
  }));
};

const editAppliance = (id: string, data: { name: string; type: string; powerRating: number; room?: string; brand?: string }) => {
  setAppliances(prev => prev.map(app => app.id === id ? { ...app, ...data } : app));
};

const deleteAppliance = (id: string) => {
  setAppliances(prev => prev.filter(app => app.id !== id));
  setUsageHistory(prev => {
    const next: UsageHistory = { ...prev };
    for (const date of Object.keys(next)) {
      if (next[date] && id in next[date]) {
        const { [id]: _, ...rest } = next[date];
        next[date] = rest;
      }
    }
    return next;
  });
};

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage appliances={appliances} alerts={alerts} usageHistory={usageHistory} />;
case 'appliances':
        return <AppliancesPage appliances={appliances} onToggleAppliance={toggleAppliance} onAddAppliance={addAppliance} onUpdateUsage={updateDailyUsage} onEditAppliance={editAppliance} onDeleteAppliance={deleteAppliance} />;
      case 'analytics':
        return <AnalyticsPage appliances={appliances} usageHistory={usageHistory} />;
      case 'alerts':
        return <AlertSystem alerts={alerts} onDismissAlert={(id) => 
          setAlerts(prev => prev.filter(alert => alert.id !== id))
        } />;
      case 'suggestions':
        return (
          <div className="space-y-4">
            {suggestions.map(suggestion => (
              <SuggestionCard key={suggestion.id} suggestion={suggestion} />
            ))}
          </div>
        );
      default:
        return <DashboardPage appliances={appliances} alerts={alerts} usageHistory={usageHistory} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="lg:pl-64">
        <main className="p-4 md:p-6 lg:p-8">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};