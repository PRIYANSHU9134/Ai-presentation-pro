import { Presentation, Twitter, Github, Linkedin } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'Product',
      links: ['Features', 'Pricing', 'API', 'Documentation']
    },
    {
      title: 'Company',
      links: ['About', 'Blog', 'Careers', 'Contact']
    },
    {
      title: 'Support',
      links: ['Help Center', 'Status', 'Report Bug', 'Feature Request']
    }
  ];

  return (
    <footer className="border-t border-[var(--glass-border)] mt-24">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-accent rounded-lg flex items-center justify-center">
                <Presentation className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold gradient-text">PresentAI Pro</span>
            </div>
            <p className="text-muted-foreground max-w-md mb-6">
              Revolutionize your presentations with AI-powered voice control. 
              From simple keywords to natural language commands.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 glass-card rounded-full flex items-center justify-center hover:shadow-glow transition-all cursor-pointer">
                <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary" />
              </div>
              <div className="w-10 h-10 glass-card rounded-full flex items-center justify-center hover:shadow-glow transition-all cursor-pointer">
                <Github className="w-5 h-5 text-muted-foreground hover:text-primary" />
              </div>
              <div className="w-10 h-10 glass-card rounded-full flex items-center justify-center hover:shadow-glow transition-all cursor-pointer">
                <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary" />
              </div>
            </div>
          </div>

          {/* Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--glass-border)] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2024 PresentAI Pro. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;