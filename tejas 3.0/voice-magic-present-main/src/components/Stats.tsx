import { useState, useEffect } from 'react';

const Stats = () => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { number: '10,000+', label: 'Active Users', color: 'text-primary' },
    { number: '98%', label: 'Satisfaction Rate', color: 'text-accent' },
    { number: '500K+', label: 'Presentations Created', color: 'text-primary' },
    { number: '99.9%', label: 'Uptime', color: 'text-accent' }
  ];

  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-6">
        <div className="glass-card p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`text-3xl lg:text-4xl font-bold mb-2 ${stat.color} ${
                  animated ? 'animate-glow' : ''
                }`}>
                  {stat.number}
                </div>
                <div className="text-muted-foreground text-sm lg:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;