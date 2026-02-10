import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Megaphone, Plus, Search, Send, Clock, CheckCircle2, Users } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface Campaign {
  id: string;
  name: string;
  type: "Promotional" | "Utility" | "Brand Recall";
  status: "Draft" | "Scheduled" | "Active" | "Completed" | "Paused";
  contacts: number;
  sent: number;
  delivered: number;
  read: number;
  creditsUsed: number;
  scheduledAt: string;
}

const mockCampaigns: Campaign[] = [
  { id: "1", name: "Diwali Sale 2025", type: "Promotional", status: "Completed", contacts: 15000, sent: 12500, delivered: 12100, read: 8400, creditsUsed: 12500, scheduledAt: "Oct 15, 2025" },
  { id: "2", name: "Order Shipped Batch", type: "Utility", status: "Active", contacts: 3500, sent: 3200, delivered: 3180, read: 2900, creditsUsed: 3200, scheduledAt: "Running" },
  { id: "3", name: "Brand Recall Q4", type: "Brand Recall", status: "Scheduled", contacts: 20000, sent: 0, delivered: 0, read: 0, creditsUsed: 0, scheduledAt: "Dec 1, 2025" },
  { id: "4", name: "Flash Sale Alert", type: "Promotional", status: "Completed", contacts: 10000, sent: 8700, delivered: 8500, read: 6200, creditsUsed: 8700, scheduledAt: "Nov 5, 2025" },
  { id: "5", name: "Welcome Series", type: "Utility", status: "Draft", contacts: 500, sent: 0, delivered: 0, read: 0, creditsUsed: 0, scheduledAt: "—" },
  { id: "6", name: "Year-End Thank You", type: "Brand Recall", status: "Paused", contacts: 18000, sent: 5000, delivered: 4900, read: 3100, creditsUsed: 5000, scheduledAt: "Paused" },
];

const statusColors: Record<string, string> = {
  Draft: "bg-muted text-muted-foreground",
  Scheduled: "bg-primary/10 text-primary",
  Active: "bg-secondary/10 text-secondary",
  Completed: "bg-secondary/20 text-secondary",
  Paused: "bg-destructive/10 text-destructive",
};

const Campaigns = () => {
  const [search, setSearch] = useState("");

  const filtered = mockCampaigns.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalSent = mockCampaigns.reduce((a, c) => a + c.sent, 0);
  const totalDelivered = mockCampaigns.reduce((a, c) => a + c.delivered, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Campaigns</h1>
          <p className="text-muted-foreground mt-1">Create and manage WhatsApp marketing campaigns.</p>
        </div>
        <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
          <Plus className="w-4 h-4 mr-2" /> Create Campaign
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Campaigns", value: mockCampaigns.length, icon: Megaphone },
          { label: "Active", value: mockCampaigns.filter((c) => c.status === "Active").length, icon: Send },
          { label: "Messages Sent", value: totalSent.toLocaleString(), icon: CheckCircle2 },
          { label: "Total Contacts", value: mockCampaigns.reduce((a, c) => a + c.contacts, 0).toLocaleString(), icon: Users },
        ].map((s) => (
          <Card key={s.label} className="bg-card border-border">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <s.icon className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-xl font-display font-bold text-foreground">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-display text-lg">All Campaigns</CardTitle>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search campaigns..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Contacts</TableHead>
                <TableHead>Delivery</TableHead>
                <TableHead className="text-right">Credits</TableHead>
                <TableHead>Schedule</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell className="text-muted-foreground">{c.type}</TableCell>
                  <TableCell><Badge className={statusColors[c.status]}>{c.status}</Badge></TableCell>
                  <TableCell className="text-right">{c.contacts.toLocaleString()}</TableCell>
                  <TableCell>
                    {c.sent > 0 ? (
                      <div className="space-y-1">
                        <Progress value={(c.delivered / c.sent) * 100} className="h-2" />
                        <p className="text-xs text-muted-foreground">{c.delivered.toLocaleString()}/{c.sent.toLocaleString()}</p>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">{c.creditsUsed > 0 ? c.creditsUsed.toLocaleString() : "—"}</TableCell>
                  <TableCell className="text-muted-foreground">{c.scheduledAt}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Campaigns;
