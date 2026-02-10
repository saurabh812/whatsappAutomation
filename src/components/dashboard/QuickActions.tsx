import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Megaphone, Package, CreditCard, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";

const actions = [
  { label: "New Campaign", icon: Megaphone, path: "/dashboard/campaigns", color: "bg-secondary text-secondary-foreground" },
  { label: "Track Order", icon: Package, path: "/dashboard/orders", color: "bg-primary text-primary-foreground" },
  { label: "Buy Credits", icon: CreditCard, path: "/dashboard/credits", color: "bg-accent text-accent-foreground" },
  { label: "Send Message", icon: Send, path: "/dashboard/templates", color: "bg-muted text-foreground" },
];

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="font-display text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <Button
              key={action.label}
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2 border-border hover:bg-muted/50"
              onClick={() => navigate(action.path)}
            >
              <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center`}>
                <action.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">{action.label}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;
