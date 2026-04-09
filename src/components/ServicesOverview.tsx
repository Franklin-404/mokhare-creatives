import { Button } from '@/components/ui/button';
import { Globe, Camera, Search, Share2, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesOverview = () => {
  const services = [
    {
      icon: Globe,
      title: 'Websites & Development',
      description: 'Lovable-powered sites built for speed, conversions, and search engines. Every pixel designed to turn visitors into bookings.',
      features: ['Conversion-focused design', 'SEO optimization', 'Mobile-first approach', 'Booking integration']
    },
    {
      icon: Camera,
      title: 'Photography & Content',
      description: 'Stunning property photography and video content that showcases your unique hospitality experience.',
      features: ['Professional photography', 'Short-form video content', 'Drone footage', 'Content editing']
    },
    {
      icon: Search,
      title: 'SEO for Hospitality',
      description: 'Local SEO strategies that put your property at the top of search results when travelers are planning their stay.',
      features: ['Local search optimization', 'Content strategy', 'Technical SEO', 'Google Business Profile']
    },
    {
      icon: Share2,
      title: 'Social Media & Advertising',
      description: 'Targeted campaigns across Meta, TikTok, and Google that reach travelers at every stage of their journey.',
      features: ['Content calendar', 'Paid advertising', 'Influencer partnerships', 'Performance tracking']
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp & Chat Bookings',
      description: 'Direct booking systems through WhatsApp and chat integration that convert inquiries into confirmed stays.',
      features: ['WhatsApp booking flows', 'Automated responses', 'Guest communication', 'Booking management']
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-display text-ink mb-6">
            Everything you need to 
            <span className="block text-emerald">fill your calendar</span>
          </h2>
          <p className="text-subtitle max-w-3xl mx-auto">
            From websites that convert to campaigns that perform, we're your complete marketing team for hospitality success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="card-elegant p-8 group">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center group-hover:bg-emerald group-hover:text-white transition-all duration-300">
                  <service.icon className="w-6 h-6 text-emerald group-hover:text-white" />
                </div>
                <h3 className="text-xl font-semibold text-ink ml-4">{service.title}</h3>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-emerald rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
        <Link to={service.title === 'Websites & Development' ? '/websites-seo' : service.title === 'Photography & Content' ? '/photography' : '/services'}>
          <Button variant="outline" className="text-emerald hover:text-emerald-dark hover:bg-emerald-50 p-0">
            Learn more
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/services">
            <Button size="lg" className="btn-hero px-8 py-4">
              View All Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;