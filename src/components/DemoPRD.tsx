import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Download, Check } from 'lucide-react';

const samplePRD = `# TaskFlow - Smart To-Do App PRD

## Product Overview
A minimalist task management app with AI-powered smart scheduling and collaboration features for busy professionals and students.

## Target User
- Busy professionals juggling multiple projects
- Students managing coursework and deadlines  
- Small teams needing lightweight collaboration

## Core Features
1. **Smart Scheduling** - AI suggests optimal task timing based on priorities and deadlines
2. **Team Sync** - Share lists and assign tasks with real-time updates
3. **Focus Mode** - Pomodoro timer with distraction blocking
4. **Quick Capture** - Voice notes and photo tasks for rapid input

## Success Metrics
- Daily active users: 50K+ within 6 months
- Task completion rate: >75%
- User retention: >40% at 30 days

## AI Development Prompts
- "Build a React task management app with drag-and-drop prioritization"
- "Create a Node.js API for real-time task collaboration with Socket.io"
- "Design a mobile-first UI with dark mode and accessibility features"`;

export const DemoPRD: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(samplePRD);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="demo-prd" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">See what you get</h2>
          <p className="text-xl text-muted-foreground">
            A sample PRD showing the depth and clarity you'll receive
          </p>
        </div>

        <Card className="feature-card p-0 overflow-hidden">
          {/* Header */}
          <div className="bg-muted/50 px-6 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              <div className="w-3 h-3 rounded-full bg-accent-peach"></div>
              <div className="w-3 h-3 rounded-full bg-accent-cyan"></div>
              <span className="ml-4 text-sm font-mono text-muted-foreground">sample-prd.md</span>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                className="flex items-center gap-2"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-accent-cyan" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy PRD
                  </>
                )}
              </Button>
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <pre className="text-sm leading-relaxed overflow-x-auto whitespace-pre-wrap font-mono text-muted-foreground">
              {samplePRD}
            </pre>
          </div>
        </Card>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            This is what you'll get — tailored to your specific idea and goals
          </p>
        </div>
      </div>
    </section>
  );
};