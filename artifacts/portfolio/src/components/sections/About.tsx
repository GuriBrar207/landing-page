import { motion } from "framer-motion";

const skills = [
  "TypeScript", "React", "Node.js", "Python", 
  "PostgreSQL", "AWS", "Docker", "Zapier", 
  "HubSpot", "Salesforce", "Make", "n8n"
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background element */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto rounded-3xl overflow-hidden border border-white/10 relative">
              <img
                src={`${import.meta.env.BASE_URL}images/avatar.png`}
                alt="Alex Carter"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 rounded-3xl shadow-[inset_0_0_50px_rgba(0,0,0,0.8)] pointer-events-none" />
            </div>
            
            {/* Decorative dots */}
            <div className="absolute -z-10 -bottom-6 -left-6 w-32 h-32 bg-[radial-gradient(hsl(var(--primary))_2px,transparent_2px)] [background-size:12px_12px] opacity-30" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed mb-8">
              <p>
                With over 8 years of experience engineering software solutions, I've had the privilege of shipping products for scrappy startups and established enterprises alike.
              </p>
              <p>
                My approach is rooted in understanding the core business problem first, then selecting the right technical tools to solve it. I'm passionate about writing clean, maintainable code and designing architectures that don't just work today, but are ready to scale tomorrow.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground mb-4">Core Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-lg bg-secondary/80 border border-white/5 text-sm font-medium text-foreground/90 hover:bg-primary/10 hover:border-primary/30 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
