import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Star, Zap, CheckCircle } from 'lucide-react';

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium'>('basic');
  const navigate = useNavigate();

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: 'Free',
      description: 'Perfect for getting started with voice control',
      features: [
        'Keyword-based commands',
        'Basic PowerPoint integration',
        '10 presentations per month',
        'Standard voice recognition',
        'Email support'
      ],
      buttonText: 'Start Free Trial',
      buttonVariant: 'glass' as const,
      popular: false
    },
    {
      id: 'premium',
      name: 'AI Premium',
      price: '$29',
      period: '/month',
      description: 'Advanced AI for natural language control',
      features: [
        'Natural language processing',
        'Advanced AI commands',
        'Unlimited presentations',
        'Real-time voice feedback',
        'Priority support',
        'Analytics dashboard',
        'Team collaboration'
      ],
      buttonText: 'Get AI Premium',
      buttonVariant: 'gradient' as const,
      popular: true
    }
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Choose Your{' '}
            <span className="gradient-text">Perfect Plan</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start with our free tier or unlock the full power of AI-driven presentation control
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => {
            const isSelected = selectedPlan === plan.id;
            return (
              <Card 
                key={index}
                className={`glass-card relative transition-all duration-300 animate-scale-in cursor-pointer ${
                  plan.popular ? 'ring-2 ring-primary shadow-glow scale-105' : 
                  isSelected ? 'ring-2 ring-accent shadow-glow-accent' : 'hover:shadow-glow-accent'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
                onClick={() => setSelectedPlan(plan.id as 'basic' | 'premium')}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-accent px-4 py-1 rounded-full flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      <span className="text-sm font-medium">Most Popular</span>
                    </div>
                  </div>
                )}

                {isSelected && (
                  <div className="absolute -top-3 right-4">
                    <div className="bg-accent text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                  </div>
                )}

              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground ml-1">{plan.period}</span>}
                </div>
                <CardDescription className="text-base mt-2">
                  {plan.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant={isSelected ? 'gradient' : plan.buttonVariant} 
                  size="lg" 
                  className="w-full group"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPlan(plan.id as 'basic' | 'premium');
                  }}
                >
                  {isSelected ? `Selected: ${plan.name}` : plan.buttonText}
                  {(plan.popular || isSelected) && <Zap className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform" />}
                </Button>
              </CardContent>
            </Card>
            );
          })}
        </div>

        <div className="text-center mt-12 space-y-4">
          <div className="glass-card p-6 max-w-md mx-auto">
            <h3 className="font-semibold mb-2">Selected Plan: 
              <span className="gradient-text ml-1">
                {plans.find(p => p.id === selectedPlan)?.name}
              </span>
            </h3>
            <Button 
              variant="gradient" 
              size="lg" 
              className="w-full"
              onClick={() => {
                navigate(`/auth?plan=${selectedPlan}`);
              }}
            >
              Continue with {plans.find(p => p.id === selectedPlan)?.name}
            </Button>
          </div>
          
          <p className="text-muted-foreground">
            All plans include 14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;