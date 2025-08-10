import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { Plus, Tv, Fan, Lightbulb, Microwave, WashingMachine, Timer, Zap } from 'lucide-react';

interface Appliance {
  id: string;
  name: string;
  type: string;
  powerRating: number;
  isActive: boolean;
  dailyUsage: number;
  lastUsed?: Date;
}

interface ApplianceTrackerProps {
  appliances: Appliance[];
  onToggleAppliance: (id: string) => void;
}

const applianceIcons: Record<string, any> = {
  tv: Tv,
  fan: Fan,
  light: Lightbulb,
  microwave: Microwave,
  geyser: Zap,
  washing_machine: WashingMachine,
  default: Zap
};

export const ApplianceTracker = ({ appliances, onToggleAppliance }: ApplianceTrackerProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newAppliance, setNewAppliance] = useState({
    name: '',
    type: 'light',
    powerRating: 0
  });

  const getApplianceIcon = (type: string) => {
    const IconComponent = applianceIcons[type] || applianceIcons.default;
    return <IconComponent className="h-5 w-5" />;
  };

  const getStatusColor = (isActive: boolean) => {
    return isActive ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground';
  };

  const formatLastUsed = (lastUsed?: Date) => {
    if (!lastUsed) return 'Never';
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - lastUsed.getTime()) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    return `${Math.floor(diffMinutes / 1440)}d ago`;
  };

  const handleAddAppliance = () => {
    // In a real app, this would call a parent function to add the appliance
    setIsDialogOpen(false);
    setNewAppliance({ name: '', type: 'light', powerRating: 0 });
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Timer className="h-5 w-5 text-primary" />
              Appliance Tracker
            </CardTitle>
            <CardDescription>
              Monitor and control your home appliances
            </CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Device
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Appliance</DialogTitle>
                <DialogDescription>
                  Add a new appliance to track its energy consumption
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Appliance Name</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Living Room TV"
                    value={newAppliance.name}
                    onChange={(e) => setNewAppliance(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="type">Type</Label>
                  <Select value={newAppliance.type} onValueChange={(value) => 
                    setNewAppliance(prev => ({ ...prev, type: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tv">Television</SelectItem>
                      <SelectItem value="fan">Fan</SelectItem>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="microwave">Microwave</SelectItem>
                      <SelectItem value="geyser">Water Heater</SelectItem>
                      <SelectItem value="washing_machine">Washing Machine</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="power">Power Rating (Watts)</Label>
                  <Input
                    id="power"
                    type="number"
                    placeholder="e.g., 100"
                    value={newAppliance.powerRating || ''}
                    onChange={(e) => setNewAppliance(prev => ({ 
                      ...prev, 
                      powerRating: parseInt(e.target.value) || 0 
                    }))}
                  />
                </div>
                <Button onClick={handleAddAppliance} className="w-full">
                  Add Appliance
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {appliances.map((appliance) => (
          <div
            key={appliance.id}
            className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
                {getApplianceIcon(appliance.type)}
              </div>
              <div>
                <h4 className="font-medium">{appliance.name}</h4>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{appliance.powerRating}W</span>
                  <span>•</span>
                  <span>{appliance.dailyUsage}h today</span>
                  <span>•</span>
                  <span>Last used: {formatLastUsed(appliance.lastUsed)}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className={getStatusColor(appliance.isActive)}>
                {appliance.isActive ? 'ON' : 'OFF'}
              </Badge>
              <Switch
                checked={appliance.isActive}
                onCheckedChange={() => onToggleAppliance(appliance.id)}
              />
            </div>
          </div>
        ))}
        
        {appliances.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Timer className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No appliances added yet</p>
            <p className="text-sm">Click "Add Device" to start tracking</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};