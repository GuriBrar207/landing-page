import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send, Loader2, CheckCircle } from "lucide-react";
import { useContact } from "@/hooks/use-contact";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const contactMutation = useContact();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    // Clear error when typing
    if (formErrors[e.target.name]) {
      setFormErrors(prev => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    
    // Basic pre-validation logic before mutation
    let hasError = false;
    const errors: Record<string, string> = {};
    
    if (formData.name.length < 2) { errors.name = "Name is too short"; hasError = true; }
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) { errors.email = "Invalid email"; hasError = true; }
    if (formData.message.length < 10) { errors.message = "Message too short"; hasError = true; }
    
    if (hasError) {
      setFormErrors(errors);
      return;
    }

    contactMutation.mutate(formData);
  };

  return (
    <section id="contact" className="py-24 bg-card/50 border-t border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">great together</span>.</h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-md">
              Whether you need a full web application built from scratch, an integration repaired, or some business logic automated, I'd love to hear about it.
            </p>
            
            <div className="space-y-6">
              <a href="mailto:alex@alexcarter.dev" className="flex items-center gap-4 group w-fit">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email me at</p>
                  <p className="text-lg font-medium">alex@alexcarter.dev</p>
                </div>
              </a>
              
              <div className="flex items-center gap-4 mt-8 pt-8 border-t border-border/50">
                <a href="#" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-[#0077b5]/20 hover:text-[#0077b5] transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-background rounded-3xl p-8 border border-border shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px]" />
              
              {contactMutation.isSuccess ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center space-y-4">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mb-4">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold">Message Sent!</h3>
                  <p className="text-muted-foreground">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                  <button 
                    onClick={() => { contactMutation.reset(); setFormData({name:'', email:'', message:''}); }}
                    className="mt-6 px-6 py-2 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-muted-foreground ml-1">Name</label>
                    <input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={contactMutation.isPending}
                      className={`w-full px-5 py-4 rounded-xl bg-secondary border ${formErrors.name ? 'border-destructive focus:ring-destructive/20' : 'border-border focus:border-primary focus:ring-primary/20'} text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-4 transition-all duration-300`}
                      placeholder="John Doe"
                    />
                    {formErrors.name && <p className="text-destructive text-sm mt-1 ml-1">{formErrors.name}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-muted-foreground ml-1">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={contactMutation.isPending}
                      className={`w-full px-5 py-4 rounded-xl bg-secondary border ${formErrors.email ? 'border-destructive focus:ring-destructive/20' : 'border-border focus:border-primary focus:ring-primary/20'} text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-4 transition-all duration-300`}
                      placeholder="john@example.com"
                    />
                    {formErrors.email && <p className="text-destructive text-sm mt-1 ml-1">{formErrors.email}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-muted-foreground ml-1">Project Details</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      disabled={contactMutation.isPending}
                      rows={5}
                      className={`w-full px-5 py-4 rounded-xl bg-secondary border ${formErrors.message ? 'border-destructive focus:ring-destructive/20' : 'border-border focus:border-primary focus:ring-primary/20'} text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-4 transition-all duration-300 resize-none`}
                      placeholder="Tell me about what you want to build..."
                    />
                    {formErrors.message && <p className="text-destructive text-sm mt-1 ml-1">{formErrors.message}</p>}
                  </div>
                  
                  <button
                    type="submit"
                    disabled={contactMutation.isPending}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    {contactMutation.isPending ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </button>
                  
                  {contactMutation.isError && (
                    <p className="text-destructive text-center text-sm">Something went wrong. Please try again.</p>
                  )}
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
