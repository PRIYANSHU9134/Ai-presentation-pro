import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Mic, Presentation, Sparkles } from 'lucide-react';
import { FloatingBlur } from './FloatingBlur';
import heroImage from '@/assets/hero-image.jpg';

const Hero = () => {
  const [currentFeature, setCurrentFeature] = useState(0);
  
  const features = [
    'Voice-Controlled Presentations',
    'AI-Powered Commands',
    'Natural Language Processing',
    'Seamless PowerPoint Integration'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floating blur effects */}
      <FloatingBlur color="purple" size="lg" className="top-20 left-10" />
      <FloatingBlur color="pink" size="md" className="top-40 right-20" />
      <FloatingBlur color="purple" size="sm" className="bottom-32 left-1/4" />
      
      <div className="container mx-auto px-6 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center glass-card px-4 py-2 mb-4">
              <Sparkles className="w-4 h-4 mr-2 text-accent" />
              <span className="text-sm text-muted-foreground">Powered by Advanced AI</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Master Your{' '}
                <span className="gradient-text">Presentations</span>
              </h1>
              
              <div className="h-16 flex items-center">
                <p className="text-xl lg:text-2xl text-muted-foreground">
                  with{' '}
                  <span className="gradient-text font-semibold transition-all duration-500">
                    {features[currentFeature]}
                  </span>
                </p>
              </div>
            </div>

            <p className="text-lg text-muted-foreground max-w-xl">
              Control your PowerPoint presentations with natural voice commands. 
              From basic keywords to advanced AI-powered conversation - revolutionize how you present.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="gradient" size="xl" className="group">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="glass" size="xl" className="group">
                <Mic className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">10K+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">98%</div>
                <div className="text-sm text-muted-foreground">Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">500K+</div>
                <div className="text-sm text-muted-foreground">Presentations</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-scale-in">
            <div className="glass-card p-4 animate-float">
              <img 
                src={heroImage} 
                alt="AI Voice Presentation Control" 
                className="w-full h-auto rounded-lg"
              />
            </div>
            
            {/* Floating icons */}
            <div className="absolute -top-4 -left-4 glass-card p-3 animate-float" style={{ animationDelay: '1s' }}>
              <Mic className="w-6 h-6 text-accent" />
            </div>
            <div className="absolute -bottom-4 -right-4 glass-card p-3 animate-float" style={{ animationDelay: '2s' }}>
              <Presentation className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;