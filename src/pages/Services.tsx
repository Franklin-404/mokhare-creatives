import { useEffect } from 'react';
import { useSEO, SEO_TEMPLATES } from '@/hooks/useSEO';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Camera, Share2, Search, Palette, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  // Implement comprehensive SEO
  useSEO(SEO_TEMPLATES.services);

  const services = [
    {
      icon: Globe,
      title: 'Website Design & Development',
      description: 'Modern, mobile-responsive websites that convert visitors into bookings',
      features: [
        'Custom design', 
        'Mobile optimization', 
        'Booking integration', 
        'Fast loading speeds', 
        <a 
          key="live-example" 
          href="https://www.blackrockresort.co.za" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-emerald hover:text-emerald-dark font-semibold underline"
        >
          Live example: blackrockresort.co.za →
        </a>
      ],
      price: 'From R15,000'
    },
    {
      icon: Camera,
      title: 'Professional Photography',
      description: 'Stunning property photography that showcases your hospitality business',
      features: ['Full property shoot', 'Aerial photography', 'Interior & exterior', 'High-resolution delivery'],
      price: 'From R8,000'
    },
    {
      icon: Share2,
      title: 'Social Media Management',
      description: 'Strategic social media campaigns that grow your following and bookings',
      features: ['Content creation', 'Daily posting', 'Community management', 'Growth strategy'],
      price: 'From R6,000/month'
    },
    {
      icon: Search,
      title: 'SEO & Digital Marketing',
      description: 'Get found by travelers searching for accommodation in your area',
      features: ['Local SEO', 'Google My Business', 'Content marketing', 'Performance tracking'],
      price: 'From R10,000/month'
    },
    {
      icon: Palette,
      title: 'Brand Identity',
      description: 'Complete brand packages that reflect your unique hospitality experience',
      features: ['Logo design', 'Brand guidelines', 'Marketing materials', 'Consistent identity'],
      price: 'From R12,000'
    },
    {
      icon: BarChart3,
      title: 'Strategic Partnerships',
      description: 'Connect with the right partners to grow your business reach',
      features: ['Partnership development', 'Cross-promotion', 'Network expansion', 'Revenue growth'],
      price: 'Custom pricing'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-b from-muted to-background">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">
              Hospitality Marketing Services Africa
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Complete marketing solutions for African lodges, resorts & hotels. 
              Drive direct bookings with our websites, SEO, photography & campaigns - serving South Africa and beyond.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="w-12 h-12 bg-emerald/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald/20 transition-colors">
                        <Icon className="w-6 h-6 text-emerald" />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <CardDescription className="text-muted-foreground">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-emerald rounded-full mr-2" />
                            {typeof feature === 'string' ? feature : feature}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-emerald">{service.price}</span>
                        <Button variant="outline" size="sm">
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-emerald text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to grow your hospitality business?
            </h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Let's discuss how we can help you attract more guests and increase your bookings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/27694922082?text=Hi%20Mokhare%20Creatives!%20I'm%20interested%20in%20your%20hospitality%20marketing%20services.%20Could%20we%20schedule%20a%20consultation?" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary" className="bg-white text-emerald hover:bg-white/90">
                  Book a Meeting
                </Button>
              </a>
              <a href="https://wa.me/27694922082?text=Hi%20Mokhare%20Creatives!%20I'm%20interested%20in%20your%20hospitality%20marketing%20services.%20Could%20we%20schedule%20a%20consultation?" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald">
                  Get Started
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;