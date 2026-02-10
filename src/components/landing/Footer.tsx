import { MessageSquare } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <a href="#" className="flex items-center gap-2 font-display text-xl font-bold mb-4">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-secondary-foreground" />
              </div>
              WaConnect
            </a>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              Automate WhatsApp messaging for order tracking and marketing campaigns.
            </p>
          </div>

          {[
            {
              title: "Product",
              links: ["Order Tracking", "Campaigns", "Analytics", "Templates"],
            },
            {
              title: "Company",
              links: ["About", "Blog", "Careers", "Contact"],
            },
            {
              title: "Legal",
              links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold mb-4 text-sm">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center text-sm text-primary-foreground/40">
          © 2026 WaConnect. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
