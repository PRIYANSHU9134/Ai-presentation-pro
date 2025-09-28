import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mic, Brain, Zap, Shield, Users, BarChart3 } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Mic,
      title: 'Voice Commands',
      description: 'Control presentations with natural speech or exact keywords',
      color: 'text-primary'
    },
    {
      icon: Brain,
      title: 'AI Processing',
      description: 'Advanced AI understands context and intent in your commands',
      color: 'text-accent'
    },
    {
      icon: Zap,
      title: 'Instant Response',
      description: 'Lightning-fast processing for seamless presentation flow',
      color: 'text-primary'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your voice data is processed securely and never stored',
      color: 'text-accent'
    },
    {
      icon: Users,
      title: 'Team Ready',
      description: 'Works great for solo presenters and team presentations',
      color: 'text-primary'
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Track presentation performance and command accuracy',
      color: 'text-accent'
    }
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Powerful Features for{' '}
            <span className="gradient-text">Modern Presenters</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transform your presentation workflow with cutting-edge voice technology and AI-powered controls
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="glass-card hover:shadow-glow-accent transition-all duration-300 animate-scale-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-gradient-card flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;