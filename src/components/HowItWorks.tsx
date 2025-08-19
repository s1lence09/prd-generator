import React from 'react';
import { Card } from '@/components/ui/card';
import { MessageSquare, FileCheck, Rocket } from 'lucide-react';

const steps = [
  {
    number: 1,
    icon: MessageSquare,
    title: "Answer 5 quick questions",
    description: "One question at a time, takes ~60 seconds.",
    color: "accent-magenta"
  },
  {
    number: 2,
    icon: FileCheck,
    title: "Receive a one-page PRD + prompts",
    description: "A readable PRD and prompts you can paste directly into an AI tool.",
    color: "accent-peach"
  },
  {
    number: 3,
    icon: Rocket,
    title: "Download starter kit or start coding",
    description: "Starter repo + instructions to get you building immediately.",
    color: "accent-cyan"
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How it works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From idea to buildable plan in three simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary-glow to-transparent z-0" 
                       style={{ transform: 'translateX(-50%)' }} />
                )}
                
                <Card className="feature-card p-8 text-center relative z-10 h-full">
                  {/* Step Number */}
                  <div className={`w-12 h-12 mx-auto mb-6 rounded-full bg-${step.color} flex items-center justify-center text-black font-bold text-xl`}>
                    {step.number}
                  </div>
                  
                  {/* Icon */}
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-${step.color}/20 flex items-center justify-center`}>
                    <Icon className={`w-8 h-8 text-${step.color}`} />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};