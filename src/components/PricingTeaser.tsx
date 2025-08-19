import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: "Free",
    price: "Free",
    period: "— forever",
    description: "Perfect for trying the platform",
    features: [
      "1 sample PRD per month (manual/template)",
      "1 starter template",
      "Basic AI prompts (exportable)",
      "Community support"
    ],
    cta: "Get Started (Free)",
    variant: "secondary" as const
  },
  {
    name: "Starter",
    price: "$5",
    period: "/ month (₹399 / month)",
    description: "Great for solo makers testing multiple ideas",
    features: [
      "Up to 10 projects / month",
      "3 starter templates",
      "~2,000 monthly credits (enough for several PRDs)",
      "Export prompts for multiple AI tools (e.g., Lovable, Bolt, Copilot, etc.)",
      "Email + community support"
    ],
    cta: "Start Starter — $5/mo",
    variant: "secondary" as const
  },
  {
    name: "Pro",
    price: "$15",
    period: "/ month (₹1,499 / month)",
    description: "For serious builders who iterate fast",
    features: [
      "Up to 50 projects / month",
      "10 starter templates + premium templates",
      "~8,000 monthly credits",
      "Team invite (2 seats) + priority support",
      "One-click starter repo download / advanced exports"
    ],
    cta: "Start Pro — $15/mo",
    variant: "secondary" as const
  },
  {
    name: "Launch — 3-Month Founder Pack",
    price: "$25",
    period: "(one-time, no auto-renew)",
    description: "Best for getting your first apps built quickly",
    features: [
      "90 days access",
      "Up to 15 PRDs total across 90 days (or equivalent credits)",
      "All starter templates included",
      "Premium AI prompts & priority email support",
      "One-time payment — no auto-renew / ideal for early adopters"
    ],
    cta: "Get 3-Month Pack — $25",
    variant: "primary" as const,
    popular: true
  }
];

export const PricingTeaser: React.FC = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Simple, transparent pricing</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start free, upgrade when you're ready to build more
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={plan.name}
              className={`feature-card p-8 relative ${
                plan.popular ? 'ring-2 ring-accent-cyan/50 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent-cyan text-black px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  Most Popular / Launch Special
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground ml-2">{plan.period}</span>
                </div>
                <p className="text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full ${
                  plan.variant === 'primary' ? 'cta-primary' : 'cta-secondary'
                }`}
              >
                {plan.cta}
              </Button>

              {plan.name === "Launch — 3-Month Founder Pack" && (
                <p className="text-xs text-center text-muted-foreground mt-4">
                  No auto-renew for pre-sales — one one-time payment. Pack gives a generous allowance to build and iterate.
                </p>
              )}
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Questions about pricing? <a href="#faq" className="text-accent-cyan hover:underline">Check our FAQ</a>
          </p>
        </div>
      </div>
    </section>
  );
};