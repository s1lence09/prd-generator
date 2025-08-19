import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { EmailCaptureModal } from '@/components/EmailCaptureModal';

const faqs = [
  {
    question: "What is a PRD?",
    answer: "A Product Requirements Document (PRD) is a one-page plan describing what to build, for whom, and how we'll measure success. Think of it as a blueprint that turns your app idea into actionable development tasks."
  },
  {
    question: "How fast will I get my PRD?",
    answer: "During our pre-launch phase, PRDs are processed manually within 24 hours. Once we launch our automated system, you'll get instant results. We're keeping quality high while we scale."
  },
  {
    question: "Will you build my app?",
    answer: "No — we produce the plan and starter files to speed up your development process. You'll get detailed PRDs, AI-ready prompts, and starter code repositories that you or your team can use to build the actual app."
  },
  {
    question: "Is my idea private?",
    answer: "Absolutely. We never share your ideas publicly or with third parties. Your submissions are processed confidentially and stored securely. We treat your intellectual property with the highest level of privacy."
  },
  {
    question: "What AI tools are supported?",
    answer: "We provide prompts optimized for ChatGPT, GitHub Copilot, Claude, Cursor, and other popular AI development tools. Our prompts are designed to work across different AI platforms with minimal modification."
  },
  {
    question: "How is pricing structured?",
    answer: "We offer a free tier with 1 PRD per month and a 3-month pack for $25 (no auto-renewal). This gives you unlimited PRDs and premium features for 3 months. Perfect for getting multiple projects off the ground."
  },
  {
    question: "Can I customize the PRD format?",
    answer: "Currently, we use a proven PRD template that works well for most apps. In the future, we'll add customization options for different industries and project types. Our current format covers all essential elements for successful app development."
  },
  {
    question: "Do you offer refunds?",
    answer: "Yes, we offer a 30-day money-back guarantee if you're not satisfied with your PRD quality. Simply email us within 30 days of purchase for a full refund."
  }
];

export const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Frequently asked questions</h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about turning ideas into PRDs
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="feature-card border-0 rounded-lg px-6"
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Still have questions?
          </p>
          <EmailCaptureModal 
            title="Get in touch"
            description="Join our waitlist and we'll keep you updated on launch."
            submitText="Get Updates"
          >
            <button className="text-accent-cyan hover:underline font-medium">
              Get in touch →
            </button>
          </EmailCaptureModal>
        </div>
      </div>
    </section>
  );
};