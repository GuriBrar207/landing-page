export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-8 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-2xl font-display font-bold tracking-tighter text-foreground">
          Alex<span className="text-primary">.dev</span>
        </div>
        
        <p className="text-muted-foreground text-sm">
          &copy; {currentYear} Alex Carter. All rights reserved.
        </p>
        
        <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
