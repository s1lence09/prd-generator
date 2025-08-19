import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Mail, Check } from 'lucide-react';
import { supabase, type WaitlistEmail } from '@/lib/supabase';
import { DialogTitle } from '@/components/ui/dialog';

interface EmailCaptureModalProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  submitText?: string;
}

export const EmailCaptureModal: React.FC<EmailCaptureModalProps> = ({ 
  children, 
  title = "Join the waitlist",
  description = "We'll notify you when we launch. No spam, just updates.",
  submitText = "Join Waitlist"
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [requestId] = useState(() => Math.random().toString(36).substr(2, 9).toUpperCase());

  const handleSubmit = async () => {
    if (email) {
      try {
        // Prepare the data for Supabase
        const waitlistData: WaitlistEmail = {
          email,
          type: 'waitlist',
          request_id: requestId
        };

        // Insert into Supabase
        const { data, error } = await supabase
          .from('waitlist_emails')
          .insert([waitlistData])
          .select();

        if (error) {
          console.error('Error capturing email:', error);
          alert(`Error capturing email: ${error.message}`);
        } else {
          console.log('Email captured successfully:', data);
          setIsSubmitted(true);
        }
      } catch (error) {
        console.error('Error capturing email:', error);
        // You might want to show an error message to the user here
      }
    }
  };

  const canProceed = () => {
    return email;
  };

  const resetModal = () => {
    setEmail('');
    setPrivacyAccepted(false);
    setIsSubmitted(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(resetModal, 300); // Reset after modal close animation
  };

  if (isSubmitted) {
    return (
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>{children}</DialogTrigger>
        <DialogContent className="modal-backdrop max-w-lg">
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-accent-cyan/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-accent-cyan" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Thanks for joining!</h2>
            <p className="text-muted-foreground mb-6">
              We'll notify you when we launch. Confirmation ID: <span className="font-mono font-bold text-accent-cyan">{requestId}</span>
            </p>
            <div className="space-y-3">
              <Button variant="outline" className="w-full" onClick={() => setIsOpen(false)}>
                View Demo PRD
              </Button>
              <Button className="cta-primary w-full" onClick={handleClose}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="modal-backdrop max-w-lg">
        <DialogTitle className="sr-only">Email Capture</DialogTitle>
        <div className="p-6">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-accent-magenta/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8 text-accent-magenta" />
            </div>
            <h2 className="text-2xl font-bold mb-4">{title}</h2>
            <p className="text-muted-foreground">
              {description}
            </p>
          </div>

          <div className="space-y-6">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              className="text-lg h-14"
              onKeyDown={(e) => e.key === 'Enter' && canProceed() && handleSubmit()}
            />

            <div className="flex items-center justify-center pt-4">
              <Button 
                onClick={handleSubmit}
                disabled={!email}
                className="cta-primary w-full"
              >
                {submitText}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};