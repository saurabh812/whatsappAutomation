import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, MessageSquare, Users, Eye, CheckCircle2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const monthlyData = [
  { month: "Jul", sent: 8200, delivered: 7900, read: 5600 },
  { month: "Aug", sent: 9500, delivered: 9200, read: 6800 },
  { month: "Sep", sent: 11000, delivered: 10700, read: 7500 },
  { month: "Oct", sent: 14200, delivered: 13800, read: 9800 },
  { month: "Nov", sent: 18500, delivered: 18000, read: 12400 },
  { month: "Dec", sent: 24580, delivered: 23900, read: 16200 },
];

const campaignTypeData = [
  { name: "Promotional", value: 45, color: "hsl(150, 60%, 45%)" },
  { name: "Utility", value: 30, color: "hsl(222, 60%, 18%)" },
  { name: "Brand Recall", value: 25, color: "hsl(200, 50%, 50%)" },
];

const deliveryRate = [
  { day: "Mon", rate: 97.2 },
  { day: "Tue", rate: 98.1 },
  { day: "Wed", rate: 97.8 },
  { day: "Thu", rate: 96.5 },
  { day: "Fri", rate: 98.4 },
  { day: "Sat", rate: 97.9 },
  { day: "Sun", rate: 98.6 },
];

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Analytics & Reports</h1>
        <p className="text-muted-foreground mt-1">Track message performance and campaign insights.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Sent", value: "86,000", change: "+18.2%", icon: MessageSquare },
          { label: "Delivered", value: "83,500", change: "97.1% rate", icon: CheckCircle2 },
          { label: "Read", value: "58,300", change: "69.8% rate", icon: Eye },
          { label: "Active Contacts", value: "8,420", change: "+340 this week", icon: Users },
        ].map((s) => (
          <Card key={s.label} className="bg-card border-border">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <s.icon className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-xl font-display font-bold text-foreground">{s.value}</p>
                <p className="text-xs text-secondary">{s.change}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="font-display text-lg">Message Volume (6 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 90%)" />
                <XAxis dataKey="month" stroke="hsl(220, 10%, 46%)" fontSize={12} />
                <YAxis stroke="hsl(220, 10%, 46%)" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: "hsl(0, 0%, 100%)", border: "1px solid hsl(220, 13%, 90%)", borderRadius: "8px" }}
                />
                <Bar dataKey="sent" fill="hsl(222, 60%, 18%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="delivered" fill="hsl(150, 60%, 45%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="read" fill="hsl(200, 50%, 50%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="font-display text-lg">Delivery Rate (This Week)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={deliveryRate}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 90%)" />
                <XAxis dataKey="day" stroke="hsl(220, 10%, 46%)" fontSize={12} />
                <YAxis domain={[95, 100]} stroke="hsl(220, 10%, 46%)" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: "hsl(0, 0%, 100%)", border: "1px solid hsl(220, 13%, 90%)", borderRadius: "8px" }}
                />
                <Line type="monotone" dataKey="rate" stroke="hsl(150, 60%, 45%)" strokeWidth={2} dot={{ fill: "hsl(150, 60%, 45%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="font-display text-lg">Campaign Split</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={campaignTypeData} dataKey="value" cx="50%" cy="50%" outerRadius={90} innerRadius={50} paddingAngle={4}>
                  {campaignTypeData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
          <CardContent className="pt-0">
            <div className="flex justify-center gap-4">
              {campaignTypeData.map((d) => (
                <div key={d.name} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{ background: d.color }} />
                  <span className="text-muted-foreground">{d.name} ({d.value}%)</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-display text-lg">Top Performing Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Diwali Sale 2025", sent: 12500, read: 8400, rate: 67.2 },
                { name: "Flash Sale Alert", sent: 8700, read: 6200, rate: 71.3 },
                { name: "Order Shipped Batch", sent: 3200, read: 2900, rate: 90.6 },
              ].map((c) => (
                <div key={c.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.sent.toLocaleString()} sent</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-bold text-secondary">{c.rate}%</p>
                    <p className="text-xs text-muted-foreground">read rate</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
