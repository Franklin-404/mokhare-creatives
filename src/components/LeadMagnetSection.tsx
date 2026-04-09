import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Download, CheckCircle, Mail } from 'lucide-react';

const LeadMagnetSection = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // Here you would integrate with your email service
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  const benefits = [
    'Complete digital marketing audit checklist',
    'Conversion optimization strategies for hospitality',
    'Local SEO blueprint for tourism businesses',
    'Social media content calendar templates',
    'ROI tracking dashboard setup guide'
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-emerald to-emerald-light text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-64 h-64 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 border border-white/15 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-8">
            <Download className="w-4 h-4 mr-2" />
            Free Strategy Guide
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get the complete
            <span className="block">Hospitality Marketing Playbook</span>
          </h2>
          
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Download our 40-page guide with proven strategies used by successful lodges, 
            resorts, and guesthouses to increase direct bookings and reduce OTA dependency.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Benefits List */}
            <div className="text-left">
              <h3 className="text-2xl font-semibold mb-6">What's inside:</h3>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-white/90 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-white/90">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Email Form */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-center mb-6">
                <Mail className="w-12 h-12 text-white mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-white mb-2">
                  Download instantly
                </h3>
                <p className="text-white/80">
                  Enter your email to receive the playbook immediately
                </p>
              </div>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-white focus:ring-white/50"
                    required
                  />
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-white text-emerald hover:bg-white/90 font-semibold"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Free Playbook
                  </Button>
                  <p className="text-xs text-white/70 text-center">
                    No spam. Unsubscribe anytime. We respect your privacy.
                  </p>
                </form>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-white mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Check your email!
                  </h3>
                  <p className="text-white/80">
                    Your playbook is on its way. Don't forget to check your spam folder.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnetSection;