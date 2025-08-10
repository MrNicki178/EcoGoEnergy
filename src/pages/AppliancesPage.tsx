import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Plus, 
  Tv, 
  Fan, 
  Lightbulb, 
  Microwave, 
  WashingMachine, 
  Timer, 
  Zap,
  Settings,
  Trash2,
  Edit,
  Power,
  TrendingUp,
  Clock,
  DollarSign,
  Activity
} from 'lucide-react';

interface Appliance {
  id: string;
  name: string;
  type: string;
  powerRating: number;
  isActive: boolean;
  dailyUsage: number;
  lastUsed?: Date;
  weeklyUsage?: number;
  monthlyUsage?: number;
  room?: string;
  brand?: string;
  purchaseDate?: string;
}

interface AppliancesPageProps {
  appliances: Appliance[];
  onToggleAppliance: (id: string) => void;
  onAddAppliance: (data: { name: string; type: string; powerRating: number; room?: string; brand?: string }) => void;
  onUpdateUsage: (id: string, hours: number) => void;
  onEditAppliance: (id: string, data: { name: string; type: string; powerRating: number; room?: string; brand?: string }) => void;
  onDeleteAppliance: (id: string) => void;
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

const roomOptions = [
  'Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Garage', 'Office', 'Balcony'
];

export const AppliancesPage = ({ appliances, onToggleAppliance, onAddAppliance, onUpdateUsage, onEditAppliance, onDeleteAppliance }: AppliancesPageProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAppliance, setEditingAppliance] = useState<Appliance | null>(null);
  const [selectedRoom, setSelectedRoom] = useState('all');
const [newAppliance, setNewAppliance] = useState({
    name: '',
    type: 'light',
    powerRating: 0,
    room: 'Living Room',
    brand: ''
  });
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    type: 'light',
    powerRating: 0,
    room: 'Living Room',
    brand: ''
  });
  const [deleteId, setDeleteId] = useState<string | null>(null);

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
  onAddAppliance({
    name: newAppliance.name,
    type: newAppliance.type,
    powerRating: newAppliance.powerRating,
    room: newAppliance.room,
    brand: newAppliance.brand,
  });
  setIsDialogOpen(false);
  setNewAppliance({ name: '', type: 'light', powerRating: 0, room: 'Living Room', brand: '' });
};

const openEdit = (app: Appliance) => {
  setEditId(app.id);
  setEditForm({
    name: app.name,
    type: app.type,
    powerRating: app.powerRating,
    room: app.room || 'Living Room',
    brand: app.brand || ''
  });
  setIsEditOpen(true);
};

const saveEdit = () => {
  if (!editId) return;
  onEditAppliance(editId, editForm);
  setIsEditOpen(false);
  setEditId(null);
};

  const filteredAppliances = selectedRoom === 'all' 
    ? appliances 
    : appliances.filter(app => app.room === selectedRoom);

  const activeAppliances = appliances.filter(app => app.isActive);
  const totalPowerDraw = activeAppliances.reduce((sum, app) => sum + app.powerRating, 0);
  const totalDailyConsumption = appliances.reduce((sum, app) => sum + (app.powerRating * app.dailyUsage / 1000), 0);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-lg font-semibold">{appliances.length}</div>
                <div className="text-sm text-muted-foreground">Total Devices</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-success/10">
                <Power className="h-5 w-5 text-success" />
              </div>
              <div>
                <div className="text-lg font-semibold">{activeAppliances.length}</div>
                <div className="text-sm text-muted-foreground">Currently Active</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-warning/10">
                <Activity className="h-5 w-5 text-warning" />
              </div>
              <div>
                <div className="text-lg font-semibold">{totalPowerDraw}W</div>
                <div className="text-sm text-muted-foreground">Power Draw</div>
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
                <div className="text-lg font-semibold">₹{(totalDailyConsumption * 6).toFixed(0)}</div>
                <div className="text-sm text-muted-foreground">Daily Cost</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Timer className="h-5 w-5 text-primary" />
                Appliance Management
              </CardTitle>
              <CardDescription>
                Monitor and control all your home appliances
              </CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <Select value={selectedRoom} onValueChange={setSelectedRoom}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Rooms</SelectItem>
                  {roomOptions.map(room => (
                    <SelectItem key={room} value={room}>{room}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Device
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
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
                    <div className="grid grid-cols-2 gap-3">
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
                        <Label htmlFor="room">Room</Label>
                        <Select value={newAppliance.room} onValueChange={(value) => 
                          setNewAppliance(prev => ({ ...prev, room: value }))
                        }>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {roomOptions.map(room => (
                              <SelectItem key={room} value={room}>{room}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="power">Power (Watts)</Label>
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
                      <div>
                        <Label htmlFor="brand">Brand (Optional)</Label>
                        <Input
                          id="brand"
                          placeholder="e.g., Samsung"
                          value={newAppliance.brand}
                          onChange={(e) => setNewAppliance(prev => ({ ...prev, brand: e.target.value }))}
                        />
                      </div>
                    </div>
                    <Button onClick={handleAddAppliance} className="w-full">
                      Add Appliance
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="grid" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="grid">Grid View</TabsTrigger>
              <TabsTrigger value="list">List View</TabsTrigger>
            </TabsList>
            
            <TabsContent value="grid" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredAppliances.map((appliance) => (
                  <Card key={appliance.id} className="border border-border/50 hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
                            {getApplianceIcon(appliance.type)}
                          </div>
                          <div>
                            <h4 className="font-medium">{appliance.name}</h4>
                            <p className="text-sm text-muted-foreground">{appliance.room || 'No room'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(appliance.isActive)}>
                            {appliance.isActive ? 'ON' : 'OFF'}
                          </Badge>
                          <Switch
                            checked={appliance.isActive}
                            onCheckedChange={() => onToggleAppliance(appliance.id)}
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Power Rating:</span>
                          <span className="font-medium">{appliance.powerRating}W</span>
                        </div>
<div className="flex items-center justify-between gap-2">
  <span className="text-muted-foreground">Daily Usage:</span>
  <Input
    type="number"
    className="h-8 w-24"
    min={0}
    step={0.1}
    value={appliance.dailyUsage}
    onChange={(e) => onUpdateUsage(appliance.id, parseFloat(e.target.value) || 0)}
  />
</div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Daily Cost:</span>
                          <span className="font-medium">₹{((appliance.powerRating * appliance.dailyUsage / 1000) * 6).toFixed(1)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Last Used:</span>
                          <span className="font-medium">{formatLastUsed(appliance.lastUsed)}</span>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t">
                        <div className="text-xs text-muted-foreground mb-1">Energy Efficiency</div>
                        <Progress value={Math.random() * 100} className="h-1.5" />
                      </div>

<div className="flex gap-2 mt-3">
  <Button variant="ghost" size="sm" className="flex-1 gap-1" onClick={() => openEdit(appliance)}>
    <Edit className="h-3 w-3" />
    Edit
  </Button>
  <Button variant="ghost" size="sm" className="flex-1 gap-1 text-destructive hover:text-destructive" onClick={() => setDeleteId(appliance.id)}>
    <Trash2 className="h-3 w-3" />
    Delete
  </Button>
</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="list" className="space-y-3">
              {filteredAppliances.map((appliance) => (
                <Card key={appliance.id} className="border border-border/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                          {getApplianceIcon(appliance.type)}
                        </div>
                        <div>
                          <h4 className="font-medium text-lg">{appliance.name}</h4>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{appliance.room || 'No room'}</span>
                            <span>•</span>
                            <span>{appliance.powerRating}W</span>
                            <span>•</span>
                            <span>{appliance.dailyUsage}h today</span>
                            <span>•</span>
                            <span>₹{((appliance.powerRating * appliance.dailyUsage / 1000) * 6).toFixed(1)}/day</span>
                            <span>•</span>
                            <span>Last used: {formatLastUsed(appliance.lastUsed)}</span>
                          </div>
                        </div>
                      </div>
<div className="flex items-center gap-4">
  <div className="text-right">
    <Badge className={getStatusColor(appliance.isActive)}>
      {appliance.isActive ? 'ON' : 'OFF'}
    </Badge>
  </div>
  <Input
    type="number"
    className="h-8 w-24"
    min={0}
    step={0.1}
    value={appliance.dailyUsage}
    onChange={(e) => onUpdateUsage(appliance.id, parseFloat(e.target.value) || 0)}
  />
  <Switch
    checked={appliance.isActive}
    onCheckedChange={() => onToggleAppliance(appliance.id)}
  />
                        <div className="flex gap-1">
<Button variant="ghost" size="sm" onClick={() => openEdit(appliance)}>
  <Edit className="h-4 w-4" />
</Button>
<Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => setDeleteId(appliance.id)}>
  <Trash2 className="h-4 w-4" />
</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>

          {filteredAppliances.length === 0 && (
            <div className="text-center py-12">
              <Timer className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium mb-2">No appliances found</h3>
              <p className="text-muted-foreground mb-4">
                {selectedRoom === 'all' 
                  ? "You haven't added any appliances yet" 
                  : `No appliances found in ${selectedRoom}`
                }
              </p>
              <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Your First Device
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Appliance Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Appliance</DialogTitle>
            <DialogDescription>Update appliance details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-name">Appliance Name</Label>
              <Input id="edit-name" value={editForm.name} onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="edit-type">Type</Label>
                <Select value={editForm.type} onValueChange={(value) => setEditForm(prev => ({ ...prev, type: value }))}>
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
                <Label htmlFor="edit-room">Room</Label>
                <Select value={editForm.room} onValueChange={(value) => setEditForm(prev => ({ ...prev, room: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {roomOptions.map(room => (
                      <SelectItem key={room} value={room}>{room}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="edit-power">Power (Watts)</Label>
                <Input id="edit-power" type="number" value={editForm.powerRating || ''} onChange={(e) => setEditForm(prev => ({ ...prev, powerRating: parseInt(e.target.value) || 0 }))} />
              </div>
              <div>
                <Label htmlFor="edit-brand">Brand (Optional)</Label>
                <Input id="edit-brand" value={editForm.brand} onChange={(e) => setEditForm(prev => ({ ...prev, brand: e.target.value }))} />
              </div>
            </div>
            <Button onClick={saveEdit} className="w-full">Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={(open) => { if (!open) setDeleteId(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete appliance?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The appliance will be removed from your list.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { if (deleteId) { onDeleteAppliance(deleteId); setDeleteId(null); } }}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};