import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "The website Mokhare Creatives designed for us exceeded all expectations. It's fast, beautiful, and perfectly showcases our property. Since launching, our direct bookings have increased by 47% and we're finally ranking at the top of Google searches. The professional photography they did really brings our resort to life online.",
      name: "Mr. Leepile",
      title: "Owner",
      company: "Black Rock Resort",
      location: "Limpopo Province",
      rating: 5
    },
    {
      quote: "The photography and content they created for us was absolutely stunning. Our social media engagement tripled, and we're getting inquiries from travelers we never reached before.",
      name: "Lisa Chen",
      title: "Marketing Director", 
      company: "Sango Safari Lodge",
      location: "Kruger National Park",
      rating: 5
    },
    {
      quote: "Working with Mokhare Creatives was like having an entire marketing department dedicated to our success. They understand hospitality because they live and breathe it.",
      name: "David Moreau",
      title: "General Manager",
      company: "Waterberg Wilderness Lodge",
      location: "Limpopo",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-ink text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-white/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 border border-white/15 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Trusted by hospitality leaders
            <span className="block text-emerald">across Africa</span>
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients say about the results we've delivered.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main Testimonial */}
            <div className="card-elegant bg-white/5 backdrop-blur-sm border-white/10 p-8 md:p-12 text-center">
              <div className="flex justify-center mb-6">
                {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-emerald fill-current" />
                ))}
              </div>
              
              <blockquote className="text-xl md:text-2xl font-light leading-relaxed mb-8 text-white/95">
                "{testimonials[currentTestimonial].quote}"
              </blockquote>
              
              <div className="flex items-center justify-center">
                <div className="w-12 h-12 bg-emerald rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-semibold text-lg">
                    {testimonials[currentTestimonial].name.charAt(0)}
                  </span>
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-sm text-white/70">
                    {testimonials[currentTestimonial].title}, {testimonials[currentTestimonial].company}
                  </div>
                  <div className="text-xs text-emerald">
                    {testimonials[currentTestimonial].location}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center mt-8 gap-4">
              <Button
                onClick={prevTestimonial}
                variant="ghost"
                size="sm"
                className="text-white/70 hover:text-white hover:bg-white/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentTestimonial ? 'bg-emerald w-8' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
              
              <Button
                onClick={nextTestimonial}
                variant="ghost"
                size="sm"
                className="text-white/70 hover:text-white hover:bg-white/10"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;