import React from 'react';
import { Card } from '@/components/ui/card';
import { FileText, Zap, Download } from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: "From idea → PRD in 2 minutes",
    description: "Get a concise plan you can act on.",
    color: "accent-magenta"
  },
  {
    icon: Zap,
    title: "Export prompts for your AI",
    description: "Copy-ready prompts for ChatGPT, Copilot, Claude, Cursor.",
    color: "accent-peach"
  },
  {
    icon: Download,
    title: "Download starter kits",
    description: "Starter repos and quick setup instructions to get you coding.",
    color: "accent-cyan"
  }
];

export const FeatureCards: React.FC = () => {
  return (
    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <Card 
            key={feature.title}
            className="feature-card p-6 text-center group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-${feature.color}/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
              <Icon className={`w-8 h-8 text-${feature.color}`} />
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
          </Card>
        );
      })}
    </div>
  );
};