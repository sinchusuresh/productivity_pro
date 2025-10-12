import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  trend?: string;
  variant?: "default" | "success" | "warning" | "destructive";
}

export const StatCard = ({
  title,
  value,
  icon: Icon,
  description,
  trend,
  variant = "default",
}: StatCardProps) => {
  const variantStyles = {
    default: "from-primary/10 to-primary/5",
    success: "from-accent/10 to-accent/5",
    warning: "from-warning/10 to-warning/5",
    destructive: "from-destructive/10 to-destructive/5",
  };

  const iconStyles = {
    default: "bg-primary/10 text-primary",
    success: "bg-accent/10 text-accent",
    warning: "bg-warning/10 text-warning",
    destructive: "bg-destructive/10 text-destructive",
  };

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <CardContent className={cn("p-6 bg-gradient-to-br", variantStyles[variant])}>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold text-foreground">{value}</p>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
            {trend && (
              <p className="text-xs font-medium text-accent">{trend}</p>
            )}
          </div>
          <div className={cn("rounded-lg p-3", iconStyles[variant])}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
