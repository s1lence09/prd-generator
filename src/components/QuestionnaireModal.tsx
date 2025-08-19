import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { ChevronLeft, ChevronRight, Mail, Check } from 'lucide-react';
import { supabase, type PRDSubmission } from '@/lib/supabase';
import { DialogTitle } from '@/components/ui/dialog';

interface Question {
  id: number;
  title: string;
  type: 'text' | 'textarea' | 'chips' | 'boolean' | 'email';
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

const questions: Question[] = [
  {
    id: 1,
    title: "One-line idea — what is your product?",
    type: "text",
    placeholder: "A fast grocery list app for roommates",
    required: true
  },
  {
    id: 2,
    title: "Who will use it?",
    type: "text",
    placeholder: "College students, busy families, shared households...",
    required: true
  },
  {
    id: 3,
    title: "Top 3 things it must do?",
    type: "textarea",
    placeholder: "1. Share lists in real-time\n2. Send notifications when items added\n3. Track who bought what",
    required: true
  },
  {
    id: 4,
    title: "Does it need login, payments, or integrations?",
    type: "textarea",
    placeholder: "Yes - needs user accounts and maybe Venmo integration for splitting costs",
    required: false
  },
  {
    id: 5,
    title: "What's your main goal?",
    type: "chips",
    options: ["Acquire users", "Make revenue", "Learn to build", "Solve my own problem", "Other"],
    required: true
  }
];

interface QuestionnaireModalProps {
  children: React.ReactNode;
}

export const QuestionnaireModal: React.FC<QuestionnaireModalProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [email, setEmail] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [requestId] = useState(() => Math.random().toString(36).substr(2, 9).toUpperCase());

  const totalSteps = questions.length;
  const progress = (currentStep / totalSteps) * 100;
  const isLastStep = currentStep === totalSteps;
  const isEmailStep = currentStep > totalSteps;

  const currentQuestion = questions[currentStep - 1];
  const currentAnswer = answers[currentStep] || '';

  const handleNext = () => {
    if (isLastStep) {
      setCurrentStep(totalSteps + 1); // Go to email step
    } else if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleAnswerChange = (value: string) => {
    setAnswers(prev => ({ ...prev, [currentStep]: value }));
  };

  const handleSubmit = async () => {
    if (email && privacyAccepted) {
      try {
        // Prepare the data for Supabase
        const prdData: PRDSubmission = {
          email,
          question_1: answers[1] || '',
          question_2: answers[2] || '',
          question_3: answers[3] || '',
          question_4: answers[4] || '',
          question_5: answers[5] || '',
          request_id: requestId
        };

        // Insert into Supabase
        const { data, error } = await supabase
          .from('prd_submissions')
          .insert([prdData])
          .select();

        if (error) {
          console.error('Error submitting PRD request:', error);
          alert(`Error submitting PRD request: ${error.message}`);
        } else {
          console.log('PRD Request Submitted successfully:', data);
          setIsSubmitted(true);
        }
      } catch (error) {
        console.error('Error submitting PRD request:', error);
        // You might want to show an error message to the user here
      }
    }
  };

  const handleSkip = () => {
    handleAnswerChange('Skipped');
    handleNext();
  };

  const canProceed = () => {
    if (isEmailStep) return email && privacyAccepted;
    if (currentQuestion?.required) return currentAnswer.trim() !== '';
    return true;
  };

  const resetModal = () => {
    setCurrentStep(1);
    setAnswers({});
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
            <h2 className="text-2xl font-bold mb-4">Thanks — your PRD request was received!</h2>
            <p className="text-muted-foreground mb-6">
              We'll email it within 24 hours. Request ID: <span className="font-mono font-bold text-accent-cyan">{requestId}</span>
            </p>
            <div className="space-y-3">
              <Button variant="outline" className="w-full" onClick={() => setIsOpen(false)}>
                View Demo PRD
              </Button>
              <Button className="cta-secondary w-full" onClick={handleClose}>
                Join Waitlist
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
      <DialogContent className="modal-backdrop max-w-2xl max-h-[90vh]">
        <DialogTitle className="sr-only">PRD Questionnaire</DialogTitle>
        <ScrollArea className="max-h-[80vh]">
          <div className="p-6">
          {!isEmailStep ? (
            <>
              {/* Progress Header */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-muted-foreground">
                    Question {currentStep} of {totalSteps}
                  </span>
                  <span className="text-sm text-accent-cyan">~60 seconds</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="progress-bar h-full rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6">{currentQuestion.title}</h2>
                
                {currentQuestion.type === 'text' && (
                  <Input
                    value={currentAnswer}
                    onChange={(e) => handleAnswerChange(e.target.value)}
                    placeholder={currentQuestion.placeholder}
                    className="text-lg h-14"
                    onKeyDown={(e) => e.key === 'Enter' && canProceed() && handleNext()}
                  />
                )}

                {currentQuestion.type === 'textarea' && (
                  <Textarea
                    value={currentAnswer}
                    onChange={(e) => handleAnswerChange(e.target.value)}
                    placeholder={currentQuestion.placeholder}
                    rows={4}
                    className="text-lg"
                  />
                )}

                {currentQuestion.type === 'chips' && (
                  <div className="space-y-3">
                    {currentQuestion.options?.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleAnswerChange(option)}
                        className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                          currentAnswer === option
                            ? 'border-accent-cyan bg-accent-cyan/10'
                            : 'border-border hover:border-accent-cyan/50'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="flex items-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </Button>

                <div className="flex items-center gap-4">
                  {!currentQuestion?.required && (
                    <Button variant="ghost" onClick={handleSkip} className="text-muted-foreground">
                      Skip
                    </Button>
                  )}
                  <Button 
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="cta-primary flex items-center gap-2"
                  >
                    {isLastStep ? 'Continue' : 'Next'}
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Email Capture */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-accent-magenta/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-8 h-8 text-accent-magenta" />
                </div>
                <h2 className="text-2xl font-bold mb-4">Where should we send your PRD?</h2>
                <p className="text-muted-foreground">
                  We'll email your PRD within 24 hours. Average wait time: 12-24 hours.
                </p>
              </div>

              <div className="space-y-6">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="text-lg h-14"
                />

                <div className="flex items-start space-x-3">
                  <Checkbox 
                    checked={privacyAccepted}
                    onCheckedChange={(checked) => setPrivacyAccepted(checked as boolean)}
                    className="mt-1"
                  />
                  <label className="text-sm text-muted-foreground leading-relaxed">
                    We'll email your PRD within 24 hours. We never share your idea or contact info.
                    Requests are processed manually during our pre-launch phase.
                  </label>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <Button variant="ghost" onClick={handleBack} className="flex items-center gap-2">
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </Button>

                  <Button 
                    onClick={handleSubmit}
                    disabled={!canProceed()}
                    className="cta-primary"
                  >
                    Send My PRD
                  </Button>
                </div>
              </div>
            </>
          )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};