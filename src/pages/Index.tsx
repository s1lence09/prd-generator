import React from 'react';
import { Button } from '@/components/ui/button';
import { NeuralCore } from '@/components/NeuralCore';
import { QuestionnaireModal } from '@/components/QuestionnaireModal';
import { EmailCaptureModal } from '@/components/EmailCaptureModal';
import { FeatureCards } from '@/components/FeatureCards';
import { HowItWorks } from '@/components/HowItWorks';
import { DemoPRD } from '@/components/DemoPRD';
import { PricingTeaser } from '@/components/PricingTeaser';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';
import { ExternalLink, HelpCircle } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-12">
        <div className="hero-card rounded-3xl max-w-7xl w-full p-12 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-hero-entrance">
              <div className="space-y-6">
                <h1 className="text-hero font-hero font-extrabold leading-tight">
                  Turn your app idea into a{' '}
                  <span className="bg-gradient-to-r from-accent-magenta to-accent-cyan bg-clip-text text-transparent">
                    buildable plan
                  </span>{' '}
                  — in minutes.
                </h1>
                
                <p className="text-large text-muted-foreground leading-relaxed max-w-lg">
                  Answer 5 quick questions. Get a one-page PRD, AI-ready prompts, 
                  and starter kit instructions.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <QuestionnaireModal>
                  <Button className="cta-primary text-lg px-8 py-6 h-auto">
                    Get free sample PRD
                  </Button>
                </QuestionnaireModal>
                
                <EmailCaptureModal>
                  <Button className="cta-secondary text-lg px-8 py-6 h-auto">
                    Join waitlist
                  </Button>
                </EmailCaptureModal>
              </div>

              {/* Microtrust */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent-cyan rounded-full"></span>
                  20k+ builders
                </span>
                <span>•</span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent-peach rounded-full"></span>
                  40+ templates
                </span>
                <span>•</span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent-magenta rounded-full"></span>
                  Works with ChatGPT · Copilot · Cursor
                </span>
              </div>

              {/* PRD Help */}
              <div className="inline-flex items-center gap-2 text-sm">
                <HelpCircle className="w-4 h-4 text-accent-cyan" />
                <button className="text-accent-cyan hover:underline">
                  What is a PRD?
                </button>
                <span className="text-xs text-muted-foreground ml-2">
                  A one-page plan describing who the product is for, top features, and success measures.
                </span>
              </div>

              {/* Manual Processing Note */}
              <p className="text-sm text-muted-foreground/80 bg-muted/30 rounded-lg p-4 border border-border/50">
                💡 We'll process free PRD requests manually at launch — expect an email within 24 hours.
              </p>
            </div>

            {/* Right Visual - Neural Core */}
            <div className="flex justify-center lg:justify-end">
              <div className="animate-scale-in" style={{ animationDelay: '0.3s' }}>
                <NeuralCore />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Strip */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FeatureCards />
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Demo PRD */}
      <DemoPRD />

      {/* Questionnaire CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="hero-card rounded-3xl p-12">
            <h2 className="text-4xl font-bold mb-6">
              Ready to turn your idea into a plan?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of builders who've transformed vague ideas into clear, 
              actionable development roadmaps.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <QuestionnaireModal>
                <Button className="cta-primary text-lg px-8 py-6 h-auto">
                  Get your free PRD
                </Button>
              </QuestionnaireModal>
              <Button 
                variant="outline" 
                className="text-lg px-8 py-6 h-auto"
                onClick={() => {
                  document.getElementById('demo-prd')?.scrollIntoView({ 
                    behavior: 'smooth' 
                  });
                }}
              >
                View sample PRD
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <PricingTeaser />

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ */}
      <FAQ />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
