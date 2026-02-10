import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const campaigns = [
  { name: "Diwali Sale 2025", type: "Promotional", status: "Completed", sent: 12500, delivered: 12100, read: 8400 },
  { name: "Order Shipped Update", type: "Utility", status: "Active", sent: 3200, delivered: 3180, read: 2900 },
  { name: "Brand Recall - Q4", type: "Brand Recall", status: "Scheduled", sent: 0, delivered: 0, read: 0 },
  { name: "Flash Sale Alert", type: "Promotional", status: "Completed", sent: 8700, delivered: 8500, read: 6200 },
];

const statusVariant = (status: string) => {
  switch (status) {
    case "Active": return "default";
    case "Completed": return "secondary";
    case "Scheduled": return "outline";
    default: return "outline";
  }
};

const RecentCampaigns = () => {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="font-display text-lg">Recent Campaigns</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Sent</TableHead>
              <TableHead className="text-right">Delivered</TableHead>
              <TableHead className="text-right">Read</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaigns.map((c) => (
              <TableRow key={c.name}>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell className="text-muted-foreground">{c.type}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(c.status)}>{c.status}</Badge>
                </TableCell>
                <TableCell className="text-right">{c.sent.toLocaleString()}</TableCell>
                <TableCell className="text-right">{c.delivered.toLocaleString()}</TableCell>
                <TableCell className="text-right">{c.read.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default RecentCampaigns;
