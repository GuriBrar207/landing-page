import { motion } from "framer-motion";
import { Search, PenTool, Code, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <Search className="w-5 h-5" />,
    title: "Discovery",
    description: "We start by deeply understanding your business goals, target audience, and specific technical requirements."
  },
  {
    number: "02",
    icon: <PenTool className="w-5 h-5" />,
    title: "Planning",
    description: "I map out the architecture, tech stack, and a clear project timeline with defined milestones."
  },
  {
    number: "03",
    icon: <Code className="w-5 h-5" />,
    title: "Development",
    description: "Iterative building begins. I keep you in the loop with regular updates and staging environments."
  },
  {
    number: "04",
    icon: <Rocket className="w-5 h-5" />,
    title: "Delivery",
    description: "Final launch, complete documentation handoff, and optional ongoing support to ensure smooth sailing."
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-card/30 border-y border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How I Work</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A transparent, predictable process ensuring we deliver exactly what your business needs, on time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector Line (hidden on mobile) */}
              {index !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-1/2 w-full h-[1px] bg-gradient-to-r from-border to-transparent" />
              )}
              
              <div className="relative z-10 flex flex-col lg:items-center lg:text-center">
                <div className="w-12 h-12 rounded-full bg-secondary border border-border flex items-center justify-center text-primary mb-6 shadow-lg">
                  {step.icon}
                </div>
                <div className="text-xs font-bold text-accent mb-2">STEP {step.number}</div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
