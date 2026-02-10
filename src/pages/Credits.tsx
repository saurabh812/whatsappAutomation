import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Wallet, CreditCard, TrendingUp, ArrowUpRight, ArrowDownRight, IndianRupee, ShoppingCart } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const plans = [
  { name: "Starter", price: "₹2,499", credits: 5000, popular: false },
  { name: "Growth", price: "₹7,999", credits: 20000, popular: true },
  { name: "Enterprise", price: "₹19,999", credits: 60000, popular: false },
];

const transactions = [
  { id: "TXN-001", type: "Purchase", description: "Growth Plan - 20,000 credits", amount: "+20,000", cost: "₹7,999", date: "Nov 28, 2025", status: "Completed" },
  { id: "TXN-002", type: "Usage", description: "Diwali Sale Campaign", amount: "-12,500", cost: "—", date: "Nov 25, 2025", status: "Completed" },
  { id: "TXN-003", type: "Usage", description: "Order Updates Batch", amount: "-3,200", cost: "—", date: "Nov 22, 2025", status: "Completed" },
  { id: "TXN-004", type: "Purchase", description: "Starter Plan - 5,000 credits", amount: "+5,000", cost: "₹2,499", date: "Nov 15, 2025", status: "Completed" },
  { id: "TXN-005", type: "Usage", description: "Flash Sale Alert", amount: "-8,700", cost: "—", date: "Nov 10, 2025", status: "Completed" },
  { id: "TXN-006", type: "Refund", description: "Failed delivery refund", amount: "+400", cost: "—", date: "Nov 8, 2025", status: "Completed" },
];

const Credits = () => {
  const currentCredits = 2100;
  const totalPurchased = 25000;
  const usagePercent = ((totalPurchased - currentCredits) / totalPurchased) * 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Credits & Billing</h1>
        <p className="text-muted-foreground mt-1">Manage your credit balance and purchase more credits via Razorpay.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Wallet className="w-5 h-5 text-secondary" />
              </div>
              <p className="text-sm text-muted-foreground">Current Balance</p>
            </div>
            <p className="text-3xl font-display font-bold text-foreground">{currentCredits.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">credits remaining</p>
            <Progress value={100 - usagePercent} className="mt-3 h-2" />
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Total Purchased</p>
            </div>
            <p className="text-3xl font-display font-bold text-foreground">{totalPurchased.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">credits all time</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <IndianRupee className="w-5 h-5 text-destructive" />
              </div>
              <p className="text-sm text-muted-foreground">Total Spent</p>
            </div>
            <p className="text-3xl font-display font-bold text-foreground">₹10,498</p>
            <p className="text-xs text-muted-foreground mt-1">via Razorpay</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg">Buy Credits</CardTitle>
          <CardDescription>Choose a plan and pay securely via Razorpay.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <Card key={plan.name} className={`border-border relative ${plan.popular ? "ring-2 ring-secondary" : ""}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground">Most Popular</Badge>
                )}
                <CardContent className="p-6 text-center space-y-4">
                  <h3 className="font-display font-bold text-foreground">{plan.name}</h3>
                  <p className="text-3xl font-display font-bold text-foreground">{plan.price}</p>
                  <p className="text-sm text-muted-foreground">{plan.credits.toLocaleString()} credits</p>
                  <p className="text-xs text-muted-foreground">₹{(parseInt(plan.price.replace(/[₹,]/g, "")) / plan.credits).toFixed(2)}/credit</p>
                  <Button className={`w-full ${plan.popular ? "bg-secondary text-secondary-foreground hover:bg-secondary/90" : ""}`} variant={plan.popular ? "default" : "outline"}>
                    <ShoppingCart className="w-4 h-4 mr-2" /> Buy Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg">Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Credits</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((t) => (
                <TableRow key={t.id}>
                  <TableCell className="font-mono text-sm">{t.id}</TableCell>
                  <TableCell>{t.description}</TableCell>
                  <TableCell>
                    <span className={`flex items-center gap-1 font-medium ${t.amount.startsWith("+") ? "text-secondary" : "text-destructive"}`}>
                      {t.amount.startsWith("+") ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {t.amount}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{t.cost}</TableCell>
                  <TableCell className="text-muted-foreground">{t.date}</TableCell>
                  <TableCell><Badge variant="outline">{t.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Credits;
