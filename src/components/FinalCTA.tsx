import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const FinalCTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-ink to-emerald-dark text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border border-white/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-white/10 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 border border-white/15 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to grow
            <span className="block text-emerald">direct bookings?</span>
          </h2>
          
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join the growing number of hospitality brands who've transformed their marketing 
            and dramatically increased revenue with our proven strategies.
          </p>

          {/* Stats Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald mb-2">3+</div>
              <div className="text-white/80">Properties Transformed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald mb-2">R2M+</div>
              <div className="text-white/80">Revenue Generated</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald mb-2">3.2x</div>
              <div className="text-white/80">Average ROAS</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a href="tel:+27694922082">
              <Button size="lg" className="bg-emerald hover:bg-emerald-light text-white px-8 py-4 text-lg font-semibold">
                <Phone className="w-5 h-5 mr-2" />
                Book Free Strategy Call
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
            <Link to="/contact#contact-form">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Get a Proposal
              </Button>
            </Link>
          </div>

          {/* Urgency/Value Prop */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-3">
              <div className="w-2 h-2 bg-emerald rounded-full mr-2 animate-pulse"></div>
              <span className="text-emerald font-medium text-sm">Limited Availability - Q3 2025</span>
            </div>
            <p className="text-white/90 text-sm">
              We only take on 3 new clients per quarter to ensure exceptional results. 
              Book your strategy call today to secure your spot for Q4 2025.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;