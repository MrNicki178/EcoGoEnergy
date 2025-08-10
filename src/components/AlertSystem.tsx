import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, X, Clock, Zap, CheckCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Alert {
  id: string;
  type: 'warning' | 'danger';
  message: string;
  appliance: string;
  timestamp: Date;
}

interface AlertSystemProps {
  alerts: Alert[];
  onDismissAlert: (id: string) => void;
}

export const AlertSystem = ({ alerts, onDismissAlert }: AlertSystemProps) => {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'danger':
        return <Zap className="h-4 w-4" />;
      case 'warning':
        return <Clock className="h-4 w-4" />;
      default:
        return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const getAlertBadgeClass = (type: string) => {
    switch (type) {
      case 'danger':
        return 'bg-danger text-danger-foreground';
      case 'warning':
        return 'bg-warning text-warning-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getAlertCardClass = (type: string) => {
    switch (type) {
      case 'danger':
        return 'border-l-4 border-l-danger bg-danger/5';
      case 'warning':
        return 'border-l-4 border-l-warning bg-warning/5';
      default:
        return 'border-l-4 border-l-muted';
    }
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-warning" />
          Energy Alerts
          {alerts.length > 0 && (
            <Badge variant="secondary" className="ml-2">
              {alerts.length}
            </Badge>
          )}
        </CardTitle>
        <CardDescription>
          Real-time notifications about your energy usage
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle className="h-12 w-12 mx-auto mb-4 text-success opacity-50" />
            <p className="text-muted-foreground">All systems running efficiently!</p>
            <p className="text-sm text-muted-foreground">No energy alerts at the moment</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg transition-all duration-200 ${getAlertCardClass(alert.type)}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <div className={`flex-shrink-0 mt-0.5 ${
                    alert.type === 'danger' ? 'text-danger' : 'text-warning'
                  }`}>
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={getAlertBadgeClass(alert.type)}>
                        {alert.type.toUpperCase()}
                      </Badge>
                      <span className="text-sm font-medium">{alert.appliance}</span>
                    </div>
                    <p className="text-sm text-foreground mb-2">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDismissAlert(alert.id)}
                  className="flex-shrink-0 h-8 w-8 p-0 hover:bg-background/80"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
};