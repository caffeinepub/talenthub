import { CheckCircle2 } from 'lucide-react';

export function SuccessAnimation() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-electric-blue/20 rounded-full animate-ping" />
              <CheckCircle2 className="w-24 h-24 text-electric-blue relative animate-scale-in" />
            </div>
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">Application Submitted Successfully!</h2>
          <p className="font-body text-lg text-muted-foreground mb-8">
            Thank you for registering with TalentHub. Our team will review your application and get in touch with you
            soon.
          </p>
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 bg-electric-blue rounded-full animate-pulse" />
            <span>You will be redirected shortly...</span>
          </div>
        </div>
      </div>
    </section>
  );
}
