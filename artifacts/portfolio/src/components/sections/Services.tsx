import { motion } from "framer-motion";
import { Code2, Workflow, Database, Layers, Server, Lightbulb } from "lucide-react";

const services = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Custom Software",
    description: "Scalable web applications, internal tools, and client portals built with modern frameworks like React and Node.js.",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "System Integrations",
    description: "Connecting your disparate tools and platforms via APIs so data flows seamlessly across your entire business.",
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "CRM Solutions",
    description: "Customization and advanced setup for Salesforce, HubSpot, and tailored CRM architectures.",
  },
  {
    icon: <Workflow className="w-6 h-6" />,
    title: "Business Automations",
    description: "Saving hundreds of hours by automating repetitive tasks using Zapier, Make, n8n, or custom scripts.",
  },
  {
    icon: <Server className="w-6 h-6" />,
    title: "Backend & APIs",
    description: "Robust RESTful APIs, microservices, and reliable cloud infrastructure optimized for performance.",
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Technical Consulting",
    description: "Architecture reviews, technology stack selection, and code audits to ensure your project starts on solid ground.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What I Do</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive technical solutions designed to streamline operations and drive business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors duration-300 overflow-hidden"
            >
              {/* Hover gradient background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(120,0,255,0.3)] transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
