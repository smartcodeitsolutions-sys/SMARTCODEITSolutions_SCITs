import logo from "@/assets/smartcode-logo.png";
import { Linkedin, Instagram, Youtube } from "lucide-react";

const Footer = () => {

  return (
    <footer className="border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="SmartCode IT Solutions" className="h-8 w-8 rounded-md" />
              <span className="text-lg font-bold text-foreground">
                Smart<span className="text-primary">Code IT Solutions</span>
              </span>
            </div>
            
            <p className="text-foreground text-base md:text-lg max-w-md mb-6 leading-relaxed font-semibold">
              SmartCode IT Solutions is a full-service digital transformation company specializing in web development, web design, digital marketing, custom software, and e-commerce solutions. Excellence through focus. We accept a limited number of projects each month to ensure every client receives our full strategic attention.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4 text-sm">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["Web Development", "E-commerce", "Digital Marketing", "AI Automation", "App Development"].map((s) => (
                <li key={s} className="hover:text-primary transition-colors cursor-pointer">{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["About Us", "Portfolio", "Careers", "Blog", "Contact"].map((s) => (
                <li key={s} className="hover:text-primary transition-colors cursor-pointer">{s}</li>
              ))}
            </ul>
          </div>
        </div>
        {/* Social Media Links */}
        <div className="flex justify-center gap-6 mb-8">
          <a
            href="https://www.linkedin.com/company/smartcode-it-solutions/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-secondary hover:bg-primary/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://www.instagram.com/smartcode_it_solution?igsh=MXVxenFxeXF2Nm5zcQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-secondary hover:bg-primary/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
          <a
            href="https://youtube.com/@smartcodeitsolutions?si=8TX36j0WflNJq1MQ"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-secondary hover:bg-primary/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
            aria-label="YouTube"
          >
            <Youtube size={20} />
          </a>
        </div>
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} SmartCode IT Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
