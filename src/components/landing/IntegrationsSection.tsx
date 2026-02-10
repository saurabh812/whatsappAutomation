import { motion } from "framer-motion";

const integrations = [
  {
    name: "Meta WhatsApp API",
    description: "Official WhatsApp Business API for reliable messaging at scale.",
    logo: "💬",
  },
  {
    name: "AWS",
    description: "Real-time order tracking and location data using AWS Order IDs.",
    logo: "☁️",
  },
  {
    name: "Razorpay",
    description: "Secure credit purchases and payment processing for Indian businesses.",
    logo: "💳",
  },
  {
    name: "Annotate",
    description: "Advanced message annotation and template management tools.",
    logo: "📝",
  },
];

const IntegrationsSection = () => {
  return (
    <section id="integrations" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-widest">Integrations</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mt-3 mb-4">
            Built on Trusted Infrastructure
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We connect with the best tools so you can focus on growing your business.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {integrations.map((int, i) => (
            <motion.div
              key={int.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 text-center hover:shadow-md hover:border-secondary/30 transition-all"
            >
              <span className="text-4xl mb-4 block">{int.logo}</span>
              <h3 className="font-display font-semibold text-foreground mb-2">{int.name}</h3>
              <p className="text-sm text-muted-foreground">{int.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
