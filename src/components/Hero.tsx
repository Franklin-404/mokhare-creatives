import { Button } from '@/components/ui/button';
import { Play, ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBackground from '@/assets/hero-background.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="w-full h-full relative">
          <img
            src={heroBackground}
            alt="Luxury hospitality interior"
            className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-[8s]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60"></div>
          <div className="absolute inset-0 bg-emerald/5"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-emerald rounded-full mr-2"></span>
            Hospitality Marketing Specialists
          </div>

          {/* Headline */}
          <h1 className="text-display text-white mb-6">
            Hospitality marketing that fills
            <span className="block text-emerald">rooms & calendars</span>
          </h1>

          {/* Subtitle */}
          <p className="text-subtitle text-white/90 max-w-2xl mx-auto mb-12">
            Websites, photography, SEO and social campaigns built for lodges, 
            guesthouses & resorts. We know hospitality because we live it.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="tel:+27694922082">
              <Button size="lg" className="btn-hero px-8 py-4 text-lg">
                <Phone className="w-5 h-5 mr-2" />
                Book a Free Strategy Call
              </Button>
            </a>
            <Link to="/work">
              <Button size="lg" variant="outline" className="btn-outline-hero px-8 py-4 text-lg border-white/30 text-white hover:bg-white/10 hover:border-white/50">
                <Play className="w-5 h-5 mr-2" />
                View Our Work
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Social Proof */}
          <div className="mt-16 text-white/70 text-sm">
            <p className="mb-4">Trusted by premium hospitality brands across Africa</p>
            <div className="flex justify-center items-center gap-8 opacity-60">
              {['Fumani Game Lodge', 'Black Rock Resort', 'Sango Resorts', 'Safari Collection'].map((client) => (
                <div key={client} className="text-xs font-medium">{client}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;