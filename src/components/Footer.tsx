import React, { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { EmailCaptureModal } from '@/components/EmailCaptureModal';
import { Label } from '@/components/ui/label';

export const Footer: React.FC = () => {
  const [reduceMotion, setReduceMotion] = useState(false);

  const handleMotionToggle = (checked: boolean) => {
    setReduceMotion(checked);
    
    // Apply reduce motion globally
    if (checked) {
      document.documentElement.style.setProperty('--animation-duration', '0s');
      document.body.classList.add('reduce-motion');
    } else {
      document.documentElement.style.removeProperty('--animation-duration');
      document.body.classList.remove('reduce-motion');
    }

    // Store preference
    localStorage.setItem('reduce-motion', checked.toString());
  };

  React.useEffect(() => {
    // Check for saved preference or system setting
    const savedPreference = localStorage.getItem('reduce-motion');
    const systemPreference = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    const shouldReduceMotion = savedPreference ? savedPreference === 'true' : systemPreference;
    
    if (shouldReduceMotion) {
      setReduceMotion(true);
      handleMotionToggle(true);
    }
  }, []);

  return (
    <footer className="py-16 px-6 border-t border-border/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent-cyan rounded-lg flex items-center justify-center">
                <span className="text-black font-bold">⚡</span>
              </div>
              <span className="text-xl font-bold">AI PRD Generator</span>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Turn your app ideas into buildable plans with AI-powered PRDs, 
              prompts, and starter kits. From concept to code in minutes.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="#features" className="hover:text-accent-cyan transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-accent-cyan transition-colors">Pricing</a></li>
              <li><a href="#demo" className="hover:text-accent-cyan transition-colors">Demo</a></li>
              <li><a href="#faq" className="hover:text-accent-cyan transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="/about" className="hover:text-accent-cyan transition-colors">About</a></li>
              <li><a href="/privacy" className="hover:text-accent-cyan transition-colors">Privacy</a></li>
              <li><a href="/terms" className="hover:text-accent-cyan transition-colors">Terms</a></li>
              <li>
                <EmailCaptureModal 
                  title="Contact Us"
                  description="Join our waitlist and we'll keep you updated."
                  submitText="Get Updates"
                >
                  <button className="hover:text-accent-cyan transition-colors">Contact</button>
                </EmailCaptureModal>
              </li>
            </ul>
          </div>
        </div>

        {/* Accessibility Controls */}
        <div className="flex items-center justify-between pt-8 border-t border-border/30">
          <div className="flex items-center space-x-2">
            <Switch 
              id="reduce-motion" 
              checked={reduceMotion}
              onCheckedChange={handleMotionToggle}
            />
            <Label htmlFor="reduce-motion" className="text-sm text-muted-foreground">
              Reduce motion
            </Label>
          </div>

          <div className="text-sm text-muted-foreground">
            © 2024 AI PRD Generator. Built for makers, by makers.
          </div>
        </div>

        {/* Small print */}
        <div className="mt-8 pt-8 border-t border-border/20">
          <p className="text-xs text-muted-foreground/80 leading-relaxed">
            This platform helps transform app ideas into structured Product Requirements Documents (PRDs) 
            and development-ready prompts. While we strive for accuracy, all generated content should be 
            reviewed and adapted to your specific needs. We do not guarantee the commercial viability 
            of any app idea or development approach suggested in our PRDs.
          </p>
        </div>
      </div>
    </footer>
  );
};