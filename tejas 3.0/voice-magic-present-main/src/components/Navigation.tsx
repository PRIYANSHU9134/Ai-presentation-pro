import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Mic, Presentation, LogOut, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Link } from 'react-router-dom';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signOut } = useAuth();

  const navItems = [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-card border-b border-[var(--glass-border)]">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-accent rounded-lg flex items-center justify-center">
              <Presentation className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold gradient-text">PresentAI Pro</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/dashboard">
                  <Button variant="outline">
                    Dashboard
                  </Button>
                </Link>
                <Button variant="outline" onClick={signOut}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Log Out
                </Button>
              </div>
            ) : (
              <>
                <Link to="/auth?mode=signin">
                  <Button variant="ghost">
                    Log In
                  </Button>
                </Link>
                <Link to="/auth?mode=signup">
                  <Button variant="outline">
                    Sign Up
                  </Button>
                </Link>
                <Link to="/auth?mode=signup">
                  <Button variant="gradient">
                    <Mic className="w-4 h-4 mr-2" />
                    Try Free
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-[var(--glass-border)]">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col space-y-2 pt-4">
                  {user ? (
                   <div className="space-y-2">
                     <Link to="/dashboard">
                       <Button variant="outline" className="justify-start w-full">
                         Dashboard
                       </Button>
                     </Link>
                     <Button variant="outline" onClick={signOut} className="justify-start">
                       <LogOut className="h-4 w-4 mr-2" />
                       Log Out
                     </Button>
                   </div>
                 ) : (
                   <>
                     <Link to="/auth?mode=signin">
                       <Button variant="ghost" className="justify-start w-full">
                         Log In
                       </Button>
                     </Link>
                     <Link to="/auth?mode=signup">
                       <Button variant="outline" className="justify-start w-full">
                         Sign Up
                       </Button>
                     </Link>
                     <Link to="/auth?mode=signup">
                       <Button variant="gradient" className="w-full">
                         <Mic className="w-4 h-4 mr-2" />
                         Try Free
                       </Button>
                     </Link>
                   </>
                 )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;