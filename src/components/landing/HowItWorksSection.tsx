import { motion } from "framer-motion";
import { UserPlus, Zap, Rocket } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Sign Up & Connect",
    description: "Create your account, connect your WhatsApp Business number via Meta API, and verify your business.",
  },
  {
    icon: Zap,
    step: "02",
    title: "Configure & Create",
    description: "Set up order tracking with AWS IDs or create marketing campaigns. Choose templates, upload contacts, estimate credits.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Launch & Analyze",
    description: "Send messages instantly or schedule them. Monitor delivery, read rates, and optimize your campaigns in real time.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-widest">How It Works</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mt-3 mb-4">
            Get Started in Three Simple Steps
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-secondary/40 to-transparent" />
              )}
              <div className="w-24 h-24 rounded-2xl bg-card border border-border shadow-sm flex items-center justify-center mx-auto mb-6 relative">
                <s.icon className="w-10 h-10 text-secondary" />
                <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-secondary text-secondary-foreground text-xs font-bold flex items-center justify-center">
                  {s.step}
                </span>
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
