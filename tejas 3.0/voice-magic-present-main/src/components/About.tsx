import { Target, Users, Award, Globe } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To help professionals, educators, and businesses deliver impactful presentations effortlessly using the power of AI and voice commands."
    },
    {
      icon: Users,
      title: "10,000+ Active Users",
      description: "Trusted by professionals worldwide for seamless presentation control."
    },
    {
      icon: Award,
      title: "98% Satisfaction",
      description: "Achieved exceptional user satisfaction across our growing community."
    },
    {
      icon: Globe,
      title: "500K+ Presentations",
      description: "Supported over half a million presentations worldwide."
    }
  ];

  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 gradient-text">
            About PresentAI Pro
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              PresentAI Pro empowers you to transform your presentations with advanced, voice-controlled technology. 
              Leveraging state-of-the-art AI, our platform enables seamless command over your PowerPoint presentations 
              using natural voice prompts. Whether you use simple keywords or engage in complex, AI-driven interactions, 
              PresentAI Pro revolutionizes your presenting experience—making it smarter, smoother, and more interactive.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((highlight, index) => (
            <div 
              key={index}
              className="glass-card p-6 text-center animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <highlight.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold mb-2">{highlight.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>

        <div className="glass-card p-8 lg:p-12">
          <h3 className="text-2xl font-bold mb-6 text-center">Why PresentAI Pro?</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-gradient-accent rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-muted-foreground">Powered by advanced AI for natural, responsive voice control</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-gradient-accent rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-muted-foreground">Suitable for all—from beginners to advanced users</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-gradient-accent rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-muted-foreground">Achieved 98% user satisfaction across 10,000+ active users</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-gradient-accent rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-muted-foreground">Supported over 500,000 presentations worldwide</p>
              </div>
            </div>
          </div>
          <div className="text-center mt-8">
            <p className="text-lg font-medium gradient-text">
              Join us in shaping the future of presentations!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;