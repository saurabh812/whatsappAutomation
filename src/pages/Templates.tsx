import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Plus, Search, Copy, Eye, CheckCircle2, Clock, X } from "lucide-react";

interface Template {
  id: string;
  name: string;
  category: "Order Update" | "Promotional" | "Utility" | "Brand Recall";
  status: "Approved" | "Pending" | "Rejected";
  body: string;
  variables: string[];
  lastUsed: string;
}

const mockTemplates: Template[] = [
  { id: "1", name: "Order Shipped", category: "Order Update", status: "Approved", body: "Hi {{1}}, your order {{2}} has been shipped! Track it here: {{3}}", variables: ["customer_name", "order_id", "tracking_link"], lastUsed: "2 hours ago" },
  { id: "2", name: "Delivery Confirmation", category: "Order Update", status: "Approved", body: "Hi {{1}}, your order {{2}} has been delivered to {{3}}. Thank you for shopping!", variables: ["customer_name", "order_id", "address"], lastUsed: "1 day ago" },
  { id: "3", name: "Flash Sale", category: "Promotional", status: "Approved", body: "🎉 {{1}}! Flat {{2}}% OFF on all products. Shop now: {{3}}. Offer ends {{4}}!", variables: ["customer_name", "discount", "link", "expiry"], lastUsed: "3 days ago" },
  { id: "4", name: "Payment Reminder", category: "Utility", status: "Pending", body: "Hi {{1}}, your payment of ₹{{2}} is pending for order {{3}}. Pay now: {{4}}", variables: ["customer_name", "amount", "order_id", "payment_link"], lastUsed: "Never" },
  { id: "5", name: "Re-engagement", category: "Brand Recall", status: "Rejected", body: "We miss you, {{1}}! Come back and enjoy {{2}}% off your next purchase. Shop: {{3}}", variables: ["customer_name", "discount", "link"], lastUsed: "Never" },
];

const statusConfig: Record<string, { icon: typeof CheckCircle2; color: string }> = {
  Approved: { icon: CheckCircle2, color: "bg-secondary/10 text-secondary" },
  Pending: { icon: Clock, color: "bg-primary/10 text-primary" },
  Rejected: { icon: X, color: "bg-destructive/10 text-destructive" },
};

const Templates = () => {
  const [search, setSearch] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  const filtered = mockTemplates.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Message Templates</h1>
          <p className="text-muted-foreground mt-1">Manage WhatsApp message templates with variables.</p>
        </div>
        <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
          <Plus className="w-4 h-4 mr-2" /> New Template
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Approved", value: mockTemplates.filter((t) => t.status === "Approved").length, color: "text-secondary" },
          { label: "Pending", value: mockTemplates.filter((t) => t.status === "Pending").length, color: "text-primary" },
          { label: "Rejected", value: mockTemplates.filter((t) => t.status === "Rejected").length, color: "text-destructive" },
        ].map((s) => (
          <Card key={s.label} className="bg-card border-border">
            <CardContent className="p-4 text-center">
              <p className={`text-3xl font-display font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search templates..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="space-y-3">
            {filtered.map((t) => {
              const config = statusConfig[t.status];
              const StatusIcon = config.icon;
              return (
                <Card
                  key={t.id}
                  className={`bg-card border-border cursor-pointer transition-all hover:shadow-md ${selectedTemplate?.id === t.id ? "ring-2 ring-secondary" : ""}`}
                  onClick={() => setSelectedTemplate(t)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-foreground">{t.name}</h3>
                          <Badge className={config.color}>
                            <StatusIcon className="w-3 h-3 mr-1" />{t.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{t.category} • Last used: {t.lastUsed}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Copy className="w-4 h-4" /></Button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{t.body}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <Card className="bg-card border-border h-fit sticky top-6">
          <CardHeader>
            <CardTitle className="font-display text-lg">
              {selectedTemplate ? "Template Preview" : "Select a Template"}
            </CardTitle>
            {selectedTemplate && <CardDescription>{selectedTemplate.category}</CardDescription>}
          </CardHeader>
          <CardContent>
            {selectedTemplate ? (
              <div className="space-y-4">
                <div className="bg-muted rounded-lg p-4">
                  <p className="text-sm text-foreground whitespace-pre-wrap">{selectedTemplate.body}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">Variables:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedTemplate.variables.map((v) => (
                      <Badge key={v} variant="outline" className="text-xs font-mono">{`{{${v}}}`}</Badge>
                    ))}
                  </div>
                </div>
                <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <Send className="w-4 h-4 mr-2" /> Use Template
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Click on a template to preview it here.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Templates;
