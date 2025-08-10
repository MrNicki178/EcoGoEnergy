import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { 
  Home, 
  Zap, 
  BarChart3, 
  AlertTriangle, 
  Lightbulb, 
  Leaf,
  Menu,
  X
} from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, description: 'Overview & Stats' },
  { id: 'appliances', label: 'Appliances', icon: Zap, description: 'Device Management' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, description: 'Energy Analytics' },
  { id: 'alerts', label: 'Alerts', icon: AlertTriangle, description: 'Notifications' },
  { id: 'suggestions', label: 'Tips', icon: Lightbulb, description: 'Energy Savings' }
];

export const Navigation = ({ currentPage, onPageChange }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden bg-card border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-success">
              <Leaf className="h-4 w-4 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
              EcoGo
            </h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mt-4 space-y-2">
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3",
                    isActive && "bg-primary text-primary-foreground"
                  )}
                  onClick={() => {
                    onPageChange(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <IconComponent className="h-4 w-4" />
                  <div className="text-left">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs opacity-70">{item.description}</div>
                  </div>
                </Button>
              );
            })}
          </div>
        )}
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <Card className="flex-1 m-4 border-0 shadow-lg">
          <CardContent className="p-6">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-success shadow-lg">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
                  EcoGo
                </h1>
                <p className="text-xs text-muted-foreground">Energy Monitor</p>
              </div>
            </div>

            {/* Navigation Items */}
            <nav className="space-y-2">
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <Button
                    key={item.id}
                    variant={isActive ? "default" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3 h-auto p-3",
                      isActive && "bg-primary text-primary-foreground shadow-md"
                    )}
                    onClick={() => onPageChange(item.id)}
                  >
                    <IconComponent className="h-4 w-4 flex-shrink-0" />
                    <div className="text-left">
                      <div className="font-medium">{item.label}</div>
                      <div className="text-xs opacity-70">{item.description}</div>
                    </div>
                  </Button>
                );
              })}
            </nav>

            {/* Energy Status */}
            <div className="mt-8 p-4 rounded-xl bg-gradient-to-br from-success/10 to-primary/10 border border-primary/20">
              <div className="text-center">
                <div className="text-2xl font-bold text-success">85%</div>
                <div className="text-xs text-muted-foreground">Energy Efficiency</div>
                <div className="mt-2 text-xs text-success">+12% this month</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};