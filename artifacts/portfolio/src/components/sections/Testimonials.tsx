import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Alex transformed our clunky internal processes into a seamless automated workflow. It felt like magic. We save over 40 hours a week now.",
    author: "Sarah Jenkins",
    role: "COO, TechFlow Inc"
  },
  {
    quote: "The custom CRM integration Alex built for us completely revolutionized how our sales team tracks leads. Incredibly professional and fast.",
    author: "Marcus Chen",
    role: "VP of Sales, Elevate"
  },
  {
    quote: "Finding a developer who understands both deep backend architecture and business strategy is rare. Alex is exactly that.",
    author: "David Ross",
    role: "Founder, StartupGrid"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 md:text-center">Client Success</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-card border border-border relative group"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20 group-hover:text-primary/40 transition-colors" />
              <p className="text-muted-foreground text-lg mb-8 relative z-10 leading-relaxed italic">
                "{item.quote}"
              </p>
              <div className="mt-auto">
                <p className="font-bold text-foreground">{item.author}</p>
                <p className="text-sm text-primary">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
