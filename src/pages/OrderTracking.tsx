import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, Search, Plus, RefreshCw, MapPin, Clock, CheckCircle2, Truck } from "lucide-react";

interface Order {
  id: string;
  awsOrderId: string;
  customerName: string;
  customerPhone: string;
  status: "Processing" | "Shipped" | "In Transit" | "Out for Delivery" | "Delivered";
  location: string;
  lastUpdated: string;
  autoNotify: boolean;
}

const mockOrders: Order[] = [
  { id: "1", awsOrderId: "AWS-ORD-78234", customerName: "Rahul Sharma", customerPhone: "+91 98765 43210", status: "In Transit", location: "Mumbai Hub", lastUpdated: "2 hours ago", autoNotify: true },
  { id: "2", awsOrderId: "AWS-ORD-78235", customerName: "Priya Patel", customerPhone: "+91 87654 32109", status: "Shipped", location: "Delhi Warehouse", lastUpdated: "5 hours ago", autoNotify: true },
  { id: "3", awsOrderId: "AWS-ORD-78236", customerName: "Amit Kumar", customerPhone: "+91 76543 21098", status: "Delivered", location: "Bangalore", lastUpdated: "1 day ago", autoNotify: false },
  { id: "4", awsOrderId: "AWS-ORD-78237", customerName: "Sneha Reddy", customerPhone: "+91 65432 10987", status: "Out for Delivery", location: "Hyderabad Local", lastUpdated: "30 min ago", autoNotify: true },
  { id: "5", awsOrderId: "AWS-ORD-78238", customerName: "Vikram Singh", customerPhone: "+91 54321 09876", status: "Processing", location: "Chennai Warehouse", lastUpdated: "3 hours ago", autoNotify: true },
];

const statusConfig: Record<string, { color: string; icon: typeof Package }> = {
  Processing: { color: "bg-muted text-muted-foreground", icon: Clock },
  Shipped: { color: "bg-primary/10 text-primary", icon: Package },
  "In Transit": { color: "bg-secondary/10 text-secondary", icon: Truck },
  "Out for Delivery": { color: "bg-ring/10 text-ring", icon: MapPin },
  Delivered: { color: "bg-secondary/20 text-secondary", icon: CheckCircle2 },
};

const OrderTracking = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [orders, setOrders] = useState(mockOrders);

  const filtered = orders.filter(
    (o) =>
      o.awsOrderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Order Tracking</h1>
          <p className="text-muted-foreground mt-1">Track AWS orders and send automated WhatsApp updates.</p>
        </div>
        <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
          <Plus className="w-4 h-4 mr-2" /> Add Order
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Orders", value: orders.length, icon: Package },
          { label: "In Transit", value: orders.filter((o) => o.status === "In Transit").length, icon: Truck },
          { label: "Delivered", value: orders.filter((o) => o.status === "Delivered").length, icon: CheckCircle2 },
          { label: "Auto-Notify Active", value: orders.filter((o) => o.autoNotify).length, icon: RefreshCw },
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
          <CardTitle className="font-display text-lg">All Orders</CardTitle>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search orders..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>AWS Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead>Auto-Notify</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((order) => {
                const config = statusConfig[order.status];
                return (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono text-sm font-medium">{order.awsOrderId}</TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell className="text-muted-foreground">{order.customerPhone}</TableCell>
                    <TableCell>
                      <Badge className={config.color}>{order.status}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{order.location}</TableCell>
                    <TableCell className="text-muted-foreground">{order.lastUpdated}</TableCell>
                    <TableCell>
                      <Badge variant={order.autoNotify ? "default" : "outline"}>
                        {order.autoNotify ? "Active" : "Off"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrderTracking;
