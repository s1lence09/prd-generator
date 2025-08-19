import React from 'react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    content: "Went from vague app idea to detailed PRD in minutes. The AI prompts saved me hours of back-and-forth with ChatGPT.",
    author: "Sarah Chen",
    role: "Indie Developer",
    avatar: "SC",
    rating: 5
  },
  {
    content: "Finally, a tool that helps translate business ideas into something technical teams can actually build. Game changer.",
    author: "Marcus Rivera",
    role: "Product Manager",
    avatar: "MR", 
    rating: 5
  },
  {
    content: "The starter kits are incredible. Got my MVP deployed in days instead of weeks. Worth every penny.",
    author: "Alex Kim",
    role: "Founder",
    avatar: "AK",
    rating: 5
  }
];

const socialProof = [
  { metric: "2k+", label: "PRDs Generated" },
  { metric: "500+", label: "Apps Built" },
  { metric: "50+", label: "Templates" },
  { metric: "98%", label: "Satisfaction" }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Loved by builders</h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of developers turning ideas into reality
          </p>
        </div>

        {/* Social Proof Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {socialProof.map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-3xl font-bold text-accent-cyan mb-2">{item.metric}</div>
              <div className="text-muted-foreground">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="feature-card p-6">
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent-peach text-accent-peach" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src="" alt={testimonial.author} />
                  <AvatarFallback className="bg-accent-cyan/20 text-accent-cyan font-semibold">
                    {testimonial.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">Trusted by developers at</p>
          <div className="flex items-center justify-center gap-8 opacity-60">
            <span className="font-semibold">YC Startups</span>
            <span>•</span>
            <span className="font-semibold">Tech Bootcamps</span>
            <span>•</span>
            <span className="font-semibold">Fortune 500</span>
            <span>•</span>
            <span className="font-semibold">Indie Hackers</span>
          </div>
        </div>
      </div>
    </section>
  );
};