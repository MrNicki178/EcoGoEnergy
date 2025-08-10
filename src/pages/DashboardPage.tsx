import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Zap, 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle, 
  Lightbulb, 
  Clock,
  Calendar,
  DollarSign,
  Activity,
  Target
} from 'lucide-react';

interface DashboardPageProps {
  appliances: any[];
  alerts: any[];
  usageHistory: Record<string, Record<string, number>>;
}

export const DashboardPage = ({ appliances, alerts, usageHistory }: DashboardPageProps) => {
  const activeAppliances = appliances.filter(app => app.isActive);
  const currentPowerDraw = activeAppliances.reduce((total, app) => total + app.powerRating, 0);
  const totalDailyConsumption = appliances.reduce((total, appliance) => {
    return total + (appliance.powerRating * appliance.dailyUsage / 1000);
  }, 0);

// Compute monthly and cost data from usage history
const COST_PER_KWH = 6;

const sumForMonth = (year: number, month: number) => {
  let total = 0;
  for (const [dateStr, byAppliance] of Object.entries(usageHistory || {})) {
    const d = new Date(`${dateStr}T00:00:00`);
    if (d.getFullYear() === year && d.getMonth() === month) {
      for (const [id, hours] of Object.entries(byAppliance)) {
        const app = appliances.find((a) => a.id === id);
        if (!app) continue;
        total += (app.powerRating * (Number(hours) || 0)) / 1000;
      }
    }
  }
  return total;
};

const now = new Date();
const currMonthKWh = sumForMonth(now.getFullYear(), now.getMonth());
const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
const lastMonthKWh = sumForMonth(prev.getFullYear(), prev.getMonth());

const yearToDateKWh = Object.entries(usageHistory || {}).reduce((sum, [dateStr, byAppliance]) => {
  const d = new Date(`${dateStr}T00:00:00`);
  if (d.getFullYear() !== now.getFullYear()) return sum;
  let day = 0;
  for (const [id, hours] of Object.entries(byAppliance)) {
    const app = appliances.find((a) => a.id === id);
    if (!app) continue;
    day += (app.powerRating * (Number(hours) || 0)) / 1000;
  }
  return sum + day;
}, 0);

const monthlyData = {
  currentMonth: Number(currMonthKWh.toFixed(1)),
  lastMonth: Number(lastMonthKWh.toFixed(1)),
  yearToDate: Number(yearToDateKWh.toFixed(1)),
  // Use last month as target; ensure >= 1 to avoid divide-by-zero
  target: Math.max(1, Number(lastMonthKWh.toFixed(1)))
};

const savingsData = {
  monthlyBill: monthlyData.currentMonth * COST_PER_KWH,
  potentialSavings: 0,
  yearToDateSavings: 0
};

  const efficiencyMetrics = {
    overallEfficiency: 85,
    peakHoursUsage: 65,
    offPeakUsage: 78,
    smartDeviceAdoption: 40
  };

  return (
    <div className="space-y-6">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/5 to-primary/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" />
              Live Power Draw
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{currentPowerDraw}W</div>
            <p className="text-sm text-muted-foreground">
              {activeAppliances.length} device(s) active
            </p>
            <div className="mt-2">
              <Progress value={(currentPowerDraw / 3000) * 100} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {((currentPowerDraw / 3000) * 100).toFixed(1)}% of capacity
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-success/5 to-success/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-success" />
              Today's Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{totalDailyConsumption.toFixed(1)} kWh</div>
            <p className="text-sm text-muted-foreground">
              ₹{(totalDailyConsumption * 6).toFixed(0)} estimated cost
            </p>
            <div className="flex items-center gap-1 mt-2 text-success">
              <TrendingDown className="h-3 w-3" />
              <span className="text-xs">12% less than yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-warning/5 to-warning/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-warning" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{alerts.length}</div>
            <p className="text-sm text-muted-foreground">
              {alerts.filter(a => a.type === 'danger').length} critical alerts
            </p>
            {alerts.length > 0 && (
              <Badge variant="secondary" className="mt-2 text-xs">
                Needs attention
              </Badge>
            )}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500/5 to-blue-500/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Activity className="h-4 w-4 text-blue-600" />
              Efficiency Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{efficiencyMetrics.overallEfficiency}%</div>
            <p className="text-sm text-muted-foreground">Energy efficiency</p>
            <div className="mt-2">
              <Progress value={efficiencyMetrics.overallEfficiency} className="h-2" />
              <p className="text-xs text-blue-600 mt-1">Excellent performance</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Monthly Overview
            </CardTitle>
            <CardDescription>
              Your energy consumption this month vs targets
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 rounded-lg bg-muted/30">
                <div className="text-lg font-semibold">{monthlyData.currentMonth} kWh</div>
                <div className="text-sm text-muted-foreground">This Month</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/30">
                <div className="text-lg font-semibold">{monthlyData.target} kWh</div>
                <div className="text-sm text-muted-foreground">Target</div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Progress to target</span>
                <span>{((monthlyData.currentMonth / monthlyData.target) * 100).toFixed(0)}%</span>
              </div>
              <Progress value={(monthlyData.currentMonth / monthlyData.target) * 100} className="h-2" />
            </div>

            <div className="flex items-center justify-between pt-2 border-t">
              <span className="text-sm text-muted-foreground">vs Last Month</span>
<div className="flex items-center gap-1 text-success">
  <TrendingDown className="h-3 w-3" />
  <span className="text-sm font-medium">
    {(monthlyData.lastMonth > 0 ? (((monthlyData.lastMonth - monthlyData.currentMonth) / monthlyData.lastMonth) * 100).toFixed(1) : '0.0')}% reduction
  </span>
</div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              Cost Analysis
            </CardTitle>
            <CardDescription>
              Your energy costs and potential savings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-3">
              <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                <span className="text-sm font-medium">Monthly Bill</span>
                <span className="text-lg font-semibold">₹{savingsData.monthlyBill.toFixed(0)}</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-success/10">
                <span className="text-sm font-medium">Potential Savings</span>
                <span className="text-lg font-semibold text-success">₹{savingsData.potentialSavings}</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-primary/10">
                <span className="text-sm font-medium">YTD Savings</span>
                <span className="text-lg font-semibold text-primary">₹{savingsData.yearToDateSavings}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Performance Metrics
          </CardTitle>
          <CardDescription>
            Detailed breakdown of your energy efficiency
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">{efficiencyMetrics.overallEfficiency}%</div>
              <div className="text-sm text-muted-foreground mb-2">Overall Efficiency</div>
              <Progress value={efficiencyMetrics.overallEfficiency} className="h-2" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning mb-2">{efficiencyMetrics.peakHoursUsage}%</div>
              <div className="text-sm text-muted-foreground mb-2">Peak Hours Usage</div>
              <Progress value={efficiencyMetrics.peakHoursUsage} className="h-2" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success mb-2">{efficiencyMetrics.offPeakUsage}%</div>
              <div className="text-sm text-muted-foreground mb-2">Off-Peak Usage</div>
              <Progress value={efficiencyMetrics.offPeakUsage} className="h-2" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">{efficiencyMetrics.smartDeviceAdoption}%</div>
              <div className="text-sm text-muted-foreground mb-2">Smart Device Adoption</div>
              <Progress value={efficiencyMetrics.smartDeviceAdoption} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

    </div>
  );
};