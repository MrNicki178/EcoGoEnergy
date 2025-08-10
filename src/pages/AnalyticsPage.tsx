import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';
import { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Clock,
  Zap,
  DollarSign,
  Activity,
  Target
} from 'lucide-react';

interface Appliance {
  id: string;
  name: string;
  type: string;
  powerRating: number;
  isActive: boolean;
  dailyUsage: number;
  lastUsed?: Date;
}

interface AnalyticsPageProps {
  appliances: Appliance[];
  usageHistory?: Record<string, Record<string, number>>;
}

const COLORS = [
  'hsl(150 60% 45%)', 
  'hsl(120 55% 50%)', 
  'hsl(45 90% 60%)', 
  'hsl(200 60% 50%)', 
  'hsl(280 60% 50%)',
  'hsl(15 80% 55%)',
  'hsl(300 50% 55%)'
];

export const AnalyticsPage = ({ appliances, usageHistory }: AnalyticsPageProps) => {
  const [timeRange, setTimeRange] = useState('week');
  const [viewType, setViewType] = useState('consumption');

  // Generate sample data for different time ranges
  const generateTimeData = (range: string) => {
    const baseConsumption = 22;
    const variation = 5;
    
    if (range === 'day') {
      return Array.from({ length: 24 }, (_, i) => ({
        time: `${i}:00`,
        consumption: baseConsumption + (Math.random() - 0.5) * variation,
        cost: (baseConsumption + (Math.random() - 0.5) * variation) * 6,
        timestamp: i
      }));
    } else if (range === 'week') {
      return [
        { time: 'Mon', consumption: 18.5, cost: 111, efficiency: 85 },
        { time: 'Tue', consumption: 22.3, cost: 134, efficiency: 78 },
        { time: 'Wed', consumption: 19.8, cost: 119, efficiency: 82 },
        { time: 'Thu', consumption: 21.5, cost: 129, efficiency: 80 },
        { time: 'Fri', consumption: 24.2, cost: 145, efficiency: 75 },
        { time: 'Sat', consumption: 26.8, cost: 161, efficiency: 70 },
        { time: 'Sun', consumption: 20.1, cost: 121, efficiency: 83 }
      ];
    } else if (range === 'month') {
      return Array.from({ length: 30 }, (_, i) => ({
        time: `Day ${i + 1}`,
        consumption: baseConsumption + (Math.random() - 0.5) * variation,
        cost: (baseConsumption + (Math.random() - 0.5) * variation) * 6,
        efficiency: 70 + Math.random() * 20
      }));
    } else {
      return Array.from({ length: 12 }, (_, i) => ({
        time: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
        consumption: baseConsumption + (Math.random() - 0.5) * variation,
        cost: (baseConsumption + (Math.random() - 0.5) * variation) * 6 * 30,
        efficiency: 70 + Math.random() * 20
      }));
    }
  };

  const timeData = generateTimeData(timeRange);
  
  // Calculate appliance data safely for empty state
  const totalApplianceConsumption = appliances.reduce((sum, app) => sum + (app.powerRating * app.dailyUsage / 1000), 0);
  const applianceData = appliances.map(appliance => {
    const value = appliance.powerRating * appliance.dailyUsage / 1000;
    const percentage = totalApplianceConsumption > 0 ? (value / totalApplianceConsumption) * 100 : 0;
    return {
      name: appliance.name,
      consumption: value.toFixed(1),
      value,
      percentage: percentage.toFixed(1)
    };
  }).sort((a, b) => b.value - a.value);

  // Peak usage analysis
  const peakAnalysis = {
    peakHour: timeRange === 'day' ? '19:00' : 'Friday',
    peakConsumption: Math.max(...timeData.map(d => d.consumption)),
    offPeakConsumption: Math.min(...timeData.map(d => d.consumption)),
    avgConsumption: timeData.reduce((sum, d) => sum + d.consumption, 0) / timeData.length
  };

  // Cost analysis
  const costAnalysis = {
    totalCost: timeData.reduce((sum, d) => sum + d.cost, 0),
    avgDailyCost: timeData.reduce((sum, d) => sum + d.cost, 0) / timeData.length,
    projectedMonthlyCost: (timeData.reduce((sum, d) => sum + d.cost, 0) / timeData.length) * 30
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Energy Analytics</h1>
          <p className="text-muted-foreground">Comprehensive insights into your energy consumption patterns</p>
        </div>
        <div className="flex gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Select value={viewType} onValueChange={setViewType}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="consumption">Energy</SelectItem>
              <SelectItem value="cost">Cost</SelectItem>
              <SelectItem value="efficiency">Efficiency</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-lg font-semibold">{peakAnalysis.avgConsumption.toFixed(1)} kWh</div>
                <div className="text-sm text-muted-foreground">Avg {timeRange === 'day' ? 'Hourly' : 'Daily'}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-warning/10">
                <TrendingUp className="h-5 w-5 text-warning" />
              </div>
              <div>
                <div className="text-lg font-semibold">{peakAnalysis.peakConsumption.toFixed(1)} kWh</div>
                <div className="text-sm text-muted-foreground">Peak Usage</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-success/10">
                <TrendingDown className="h-5 w-5 text-success" />
              </div>
              <div>
                <div className="text-lg font-semibold">{peakAnalysis.offPeakConsumption.toFixed(1)} kWh</div>
                <div className="text-sm text-muted-foreground">Lowest Usage</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500/10">
                <DollarSign className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-lg font-semibold">₹{costAnalysis.avgDailyCost.toFixed(0)}</div>
                <div className="text-sm text-muted-foreground">Avg Daily Cost</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Time Series Chart */}
        <Card className="border-0 shadow-lg lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              {viewType === 'consumption' ? 'Energy Consumption' : viewType === 'cost' ? 'Cost Analysis' : 'Efficiency Trends'} Over Time
            </CardTitle>
            <CardDescription>
              {timeRange === 'day' ? 'Hourly breakdown for today' : 
               timeRange === 'week' ? 'Daily breakdown for this week' :
               timeRange === 'month' ? 'Daily breakdown for this month' :
               'Monthly breakdown for this year'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                {viewType === 'efficiency' ? (
                  <LineChart data={timeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                      formatter={(value: any) => [`${Number(value).toFixed(1)}%`, 'Efficiency']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="efficiency" 
                      stroke="hsl(150 60% 45%)" 
                      strokeWidth={3}
                      dot={{ fill: 'hsl(150 60% 45%)', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                ) : (
                  <AreaChart data={timeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                      formatter={(value: any) => [
                        viewType === 'consumption' ? `${Number(value).toFixed(1)} kWh` : `₹${Number(value).toFixed(0)}`,
                        viewType === 'consumption' ? 'Energy' : 'Cost'
                      ]}
                    />
                    <Area 
                      type="monotone" 
                      dataKey={viewType} 
                      stroke="hsl(150 60% 45%)" 
                      fill="url(#colorGradient)"
                      strokeWidth={2}
                    />
                    <defs>
                      <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(150 60% 45%)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(150 60% 45%)" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Appliance Breakdown */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Appliance Breakdown
            </CardTitle>
            <CardDescription>
              Energy consumption by device
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={applianceData.slice(0, 6)}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {applianceData.slice(0, 6).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: any, name: string) => [`${Number(value).toFixed(1)} kWh`, 'Consumption']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {applianceData.slice(0, 6).map((item, index) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{item.consumption} kWh</span>
                    <Badge variant="secondary" className="text-xs">
                      {item.percentage}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Peak Analysis */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Peak Usage Analysis
            </CardTitle>
            <CardDescription>
              When you use the most energy
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg bg-gradient-to-r from-warning/10 to-warning/5 border border-warning/20">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4 text-warning" />
                <span className="font-medium text-sm">Peak Usage</span>
              </div>
              <div className="text-lg font-semibold">{peakAnalysis.peakHour}</div>
              <div className="text-sm text-muted-foreground">
                {peakAnalysis.peakConsumption.toFixed(1)} kWh consumption
              </div>
            </div>

            <div className="p-4 rounded-lg bg-gradient-to-r from-success/10 to-success/5 border border-success/20">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="h-4 w-4 text-success" />
                <span className="font-medium text-sm">Optimal Usage</span>
              </div>
              <div className="text-lg font-semibold">Off-Peak Hours</div>
              <div className="text-sm text-muted-foreground">
                {peakAnalysis.offPeakConsumption.toFixed(1)} kWh average
              </div>
            </div>

            <div className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-primary" />
                <span className="font-medium text-sm">Efficiency Target</span>
              </div>
              <div className="text-lg font-semibold">85% Goal</div>
              <div className="text-sm text-muted-foreground">
                Currently at 78% efficiency
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analysis */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Detailed Analytics
          </CardTitle>
          <CardDescription>
            Comprehensive breakdown of your energy patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="consumption" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="consumption">Consumption Patterns</TabsTrigger>
              <TabsTrigger value="costs">Cost Analysis</TabsTrigger>
              <TabsTrigger value="efficiency">Efficiency Metrics</TabsTrigger>
            </TabsList>
            
            <TabsContent value="consumption" className="space-y-4 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <div className="text-2xl font-bold text-primary">{(timeData.reduce((sum, d) => sum + d.consumption, 0)).toFixed(1)}</div>
                  <div className="text-sm text-muted-foreground">Total kWh ({timeRange})</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <div className="text-2xl font-bold text-success">{peakAnalysis.avgConsumption.toFixed(1)}</div>
                  <div className="text-sm text-muted-foreground">Average kWh/day</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <div className="text-2xl font-bold text-warning">{((peakAnalysis.peakConsumption - peakAnalysis.offPeakConsumption) / peakAnalysis.avgConsumption * 100).toFixed(0)}%</div>
                  <div className="text-sm text-muted-foreground">Peak vs Avg Variance</div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="costs" className="space-y-4 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <div className="text-2xl font-bold text-primary">₹{costAnalysis.totalCost.toFixed(0)}</div>
                  <div className="text-sm text-muted-foreground">Total Cost ({timeRange})</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <div className="text-2xl font-bold text-success">₹{costAnalysis.avgDailyCost.toFixed(0)}</div>
                  <div className="text-sm text-muted-foreground">Average Daily Cost</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <div className="text-2xl font-bold text-warning">₹{costAnalysis.projectedMonthlyCost.toFixed(0)}</div>
                  <div className="text-sm text-muted-foreground">Projected Monthly</div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="efficiency" className="space-y-4 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <div className="text-2xl font-bold text-primary">78%</div>
                  <div className="text-sm text-muted-foreground">Overall Efficiency</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <div className="text-2xl font-bold text-success">85%</div>
                  <div className="text-sm text-muted-foreground">Target Efficiency</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <div className="text-2xl font-bold text-warning">+5%</div>
                  <div className="text-sm text-muted-foreground">Improvement Needed</div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};