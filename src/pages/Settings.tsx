import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings as SettingsIcon, User, Building2, MessageSquare, Bell, Shield, Key } from "lucide-react";

const Settings = () => {
  const [notifications, setNotifications] = useState({
    campaignComplete: true,
    lowCredits: true,
    orderDelivered: false,
    weeklyReport: true,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account, business profile, and integrations.</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-muted">
          <TabsTrigger value="profile" className="gap-2"><User className="w-4 h-4" />Profile</TabsTrigger>
          <TabsTrigger value="business" className="gap-2"><Building2 className="w-4 h-4" />Business</TabsTrigger>
          <TabsTrigger value="whatsapp" className="gap-2"><MessageSquare className="w-4 h-4" />WhatsApp</TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2"><Bell className="w-4 h-4" />Notifications</TabsTrigger>
          <TabsTrigger value="api" className="gap-2"><Key className="w-4 h-4" />API Keys</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-display text-lg">Profile Information</CardTitle>
              <CardDescription>Update your personal details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">First Name</label>
                  <Input defaultValue="Rajesh" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Last Name</label>
                  <Input defaultValue="Kumar" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <Input defaultValue="rajesh@acmecorp.in" type="email" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Phone</label>
                <Input defaultValue="+91 98765 43210" />
              </div>
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="business">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-display text-lg">Business Profile</CardTitle>
              <CardDescription>Your business verification details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Business Name</label>
                <Input defaultValue="Acme Corporation Pvt Ltd" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">GST Number</label>
                <Input defaultValue="22AAAAA0000A1Z5" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Business Category</label>
                <Input defaultValue="E-commerce" />
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-secondary/10 text-secondary"><Shield className="w-3 h-3 mr-1" /> Verified</Badge>
                <span className="text-xs text-muted-foreground">Business verified on Oct 12, 2025</span>
              </div>
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">Update Business</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="whatsapp">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-display text-lg">WhatsApp Business API</CardTitle>
              <CardDescription>Manage your Meta WhatsApp connection.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              <div className="p-4 rounded-lg bg-muted/50 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">+91 98765 00001</p>
                  <p className="text-xs text-muted-foreground">Primary WhatsApp Number</p>
                </div>
                <Badge className="bg-secondary/10 text-secondary">Connected</Badge>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Meta Business Account ID</label>
                <Input defaultValue="1234567890" disabled />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">WhatsApp Business Account ID</label>
                <Input defaultValue="0987654321" disabled />
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline">Quality Rating: High</Badge>
                <Badge variant="outline">Messaging Limit: 10K/day</Badge>
              </div>
              <Button variant="outline">Reconnect API</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-display text-lg">Notification Preferences</CardTitle>
              <CardDescription>Choose what alerts you want to receive.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              {[
                { key: "campaignComplete" as const, label: "Campaign Completed", desc: "Get notified when a campaign finishes sending." },
                { key: "lowCredits" as const, label: "Low Credit Alert", desc: "Alert when credits drop below 500." },
                { key: "orderDelivered" as const, label: "Order Delivered", desc: "Notification when tracked orders are delivered." },
                { key: "weeklyReport" as const, label: "Weekly Report", desc: "Receive a weekly analytics summary email." },
              ].map((n) => (
                <div key={n.key} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium text-foreground">{n.label}</p>
                    <p className="text-xs text-muted-foreground">{n.desc}</p>
                  </div>
                  <Switch
                    checked={notifications[n.key]}
                    onCheckedChange={(v) => setNotifications((prev) => ({ ...prev, [n.key]: v }))}
                  />
                </div>
              ))}
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">Save Preferences</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-display text-lg">API Keys & Integrations</CardTitle>
              <CardDescription>Manage your integration credentials.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              {[
                { name: "Meta API Token", value: "EAABs...•••••", status: "Active" },
                { name: "AWS Access Key", value: "AKIA...•••••", status: "Active" },
                { name: "Razorpay Key", value: "rzp_live_...•••••", status: "Active" },
                { name: "Annotate API", value: "ant_...•••••", status: "Inactive" },
              ].map((key) => (
                <div key={key.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium text-foreground">{key.name}</p>
                    <p className="text-xs font-mono text-muted-foreground">{key.value}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={key.status === "Active" ? "default" : "outline"}>{key.status}</Badge>
                    <Button variant="ghost" size="sm">Edit</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
