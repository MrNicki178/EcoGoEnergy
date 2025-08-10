import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, BarChart3 } from 'lucide-react';

interface Appliance {
  id: string;
  name: string;
  type: string;
  powerRating: number;
  isActive: boolean;
  dailyUsage: number;
  lastUsed?: Date;
}

interface EnergyChartProps {
  appliances: Appliance[];
}

const COLORS = ['hsl(150 60% 45%)', 'hsl(120 55% 50%)', 'hsl(45 90% 60%)', 'hsl(200 60% 50%)', 'hsl(280 60% 50%)'];

export const EnergyChart = ({ appliances }: EnergyChartProps) => {
  // Generate sample data for the past week
  const weeklyData = [
    { day: 'Mon', consumption: 18.5, cost: 111 },
    { day: 'Tue', consumption: 22.3, cost: 134 },
    { day: 'Wed', consumption: 19.8, cost: 119 },
    { day: 'Thu', consumption: 21.5, cost: 129 },
    { day: 'Fri', consumption: 24.2, cost: 145 },
    { day: 'Sat', consumption: 26.8, cost: 161 },
    { day: 'Sun', consumption: 20.1, cost: 121 }
  ];

  // Calculate energy consumption by appliance type
  const applianceData = appliances.map(appliance => ({
    name: appliance.name,
    consumption: (appliance.powerRating * appliance.dailyUsage / 1000).toFixed(1),
    value: appliance.powerRating * appliance.dailyUsage / 1000
  })).sort((a, b) => b.value - a.value);

  const totalConsumption = weeklyData.reduce((sum, day) => sum + day.consumption, 0);
  const avgDaily = totalConsumption / 7;
  const weeklyTrend = ((weeklyData[6].consumption - weeklyData[0].consumption) / weeklyData[0].consumption * 100);

  return (
    <div className="space-y-6">
      {/* Weekly Consumption Chart */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Weekly Energy Consumption
          </CardTitle>
          <CardDescription>
            Your energy usage pattern over the past 7 days
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="day" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value: any, name: string) => [
                    name === 'consumption' ? `${value} kWh` : `₹${value}`,
                    name === 'consumption' ? 'Energy' : 'Cost'
                  ]}
                />
                <Bar 
                  dataKey="consumption" 
                  fill="hsl(150 60% 45%)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Total This Week</p>
              <p className="text-lg font-semibold text-primary">{totalConsumption.toFixed(1)} kWh</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Daily Average</p>
              <p className="text-lg font-semibold">{avgDaily.toFixed(1)} kWh</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Weekly Trend</p>
              <p className={`text-lg font-semibold flex items-center justify-center gap-1 ${
                weeklyTrend > 0 ? 'text-warning' : 'text-success'
              }`}>
                <TrendingUp className={`h-4 w-4 ${weeklyTrend > 0 ? 'rotate-0' : 'rotate-180'}`} />
                {Math.abs(weeklyTrend).toFixed(1)}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appliance Breakdown */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Today's Consumption by Appliance
          </CardTitle>
          <CardDescription>
            Energy breakdown by individual appliances
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={applianceData.slice(0, 5)}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {applianceData.slice(0, 5).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: any) => [`${Number(value).toFixed(1)} kWh`, 'Consumption']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend and Stats */}
            <div className="space-y-3">
              {applianceData.slice(0, 5).map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {item.consumption} kWh
                  </span>
                </div>
              ))}
              
              {applianceData.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No appliance data available</p>
                  <p className="text-xs">Start tracking appliances to see breakdown</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};