import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingDown, Lightbulb, Timer, Thermometer, ArrowRight } from 'lucide-react';

interface Suggestion {
  id: string;
  title: string;
  description: string;
  potentialSavings: string;
  category: string;
}

interface SuggestionCardProps {
  suggestion: Suggestion;
}

export const SuggestionCard = ({ suggestion }: SuggestionCardProps) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'lighting':
        return <Lightbulb className="h-4 w-4" />;
      case 'heating':
        return <Thermometer className="h-4 w-4" />;
      case 'timing':
        return <Timer className="h-4 w-4" />;
      default:
        return <TrendingDown className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'lighting':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'heating':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'timing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default:
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    }
  };

  return (
    <Card className="border-0 bg-gradient-to-r from-muted/30 to-accent/20 hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary">
                {getCategoryIcon(suggestion.category)}
              </div>
              <h4 className="font-medium text-sm">{suggestion.title}</h4>
              <Badge className={`text-xs ${getCategoryColor(suggestion.category)}`}>
                {suggestion.category}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
              {suggestion.description}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-success" />
                <span className="text-sm font-medium text-success">
                  Save {suggestion.potentialSavings}
                </span>
              </div>
              <Button variant="ghost" size="sm" className="gap-1 text-xs h-8 px-3">
                Learn More
                <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};