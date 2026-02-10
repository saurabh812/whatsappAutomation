import { motion } from "framer-motion";
import { Package, Megaphone, BarChart3, CreditCard, Users, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Package,
    title: "Order Tracking Notifications",
    description: "Automatically send WhatsApp updates using AWS Order IDs. Customers stay informed at every step.",
  },
  {
    icon: Megaphone,
    title: "Marketing Campaigns",
    description: "Run promotional, utility, and brand recall campaigns. Upload contacts, pick a template, and send.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Track delivery rates, read receipts, and campaign performance with detailed dashboards.",
  },
  {
    icon: CreditCard,
    title: "Credit-Based Pricing",
    description: "Pay only for what you send. Buy credits via Razorpay and track every transaction transparently.",
  },
  {
    icon: Users,
    title: "Client Management",
    description: "Onboard clients, verify businesses, manage WhatsApp numbers, and monitor everything from one panel.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    description: "Built on Meta's official API with end-to-end compliance. Your data and your customers' data stays safe.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-widest">Features</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mt-3 mb-4">
            Everything You Need to Scale WhatsApp
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From order notifications to full-blown marketing campaigns — manage it all with powerful tools built for growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-xl border border-border bg-card p-8 hover:shadow-lg hover:border-secondary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-5 group-hover:bg-secondary/20 transition-colors">
                <f.icon className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
