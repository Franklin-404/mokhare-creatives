import { useEffect } from 'react';
import { useSEO, SEO_TEMPLATES } from '@/hooks/useSEO';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Globe, Search, Smartphone, Zap, BarChart3, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBackground from '@/assets/hero-background.jpg';

const WebsitesSEO = () => {
  // Implement comprehensive SEO
  useSEO(SEO_TEMPLATES.websitesSEO);

  const services = [
    {
      icon: Globe,
      title: 'Website Design & Development',
      description: 'Beautiful, fast-loading websites designed specifically for hospitality businesses',
      features: ['Custom design', 'Mobile responsive', 'Booking integration', 'Fast loading speeds']
    },
    {
      icon: Search,
      title: 'Search Engine Optimization',
      description: 'Get found by travelers searching for accommodation in your area',
      features: ['Local SEO', 'Google My Business', 'Content optimization', 'Technical SEO']
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimization',
      description: 'Ensure your website works perfectly on all devices and screen sizes',
      features: ['Responsive design', 'Touch-friendly interface', 'Fast mobile loading', 'App-like experience']
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Lightning-fast websites that keep visitors engaged and convert better',
      features: ['Speed optimization', 'Image compression', 'Code optimization', 'CDN integration']
    },
    {
      icon: BarChart3,
      title: 'Analytics & Tracking',
      description: 'Understand your website visitors and track your marketing success',
      features: ['Google Analytics', 'Conversion tracking', 'Performance reports', 'ROI measurement']
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroBackground}
              alt="Luxury hospitality interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-emerald/20 via-transparent to-transparent"></div>
          </div>
          
          <div className="relative container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <Badge variant="outline" className="mb-6 px-4 py-2 text-white border-white/30 bg-white/10 backdrop-blur-sm">
                Websites & SEO Services
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Hotel & Lodge Website Design + SEO
                <span className="block text-emerald">Services Africa</span>
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
                Professional website design and SEO services specifically crafted for hospitality businesses. 
                Get more direct bookings with fast, beautiful, and search-optimized websites.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="tel:+27694922082">
                  <Button size="lg" className="btn-hero px-8 py-4 text-lg">
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now
                  </Button>
                </a>
                <Link to="/contact#contact-form">
                  <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 px-8 py-4 text-lg">
                    Get Free Quote
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Showcase Section */}
        <section className="py-20 bg-gradient-to-br from-emerald/5 via-background to-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-emerald text-white">Live Portfolio</Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-ink mb-6">
                See Our Work In Action
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Experience the quality of our website design and development with a live example from our portfolio.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Card className="overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="bg-gradient-to-br from-emerald to-emerald-dark p-8 lg:p-12 text-white flex flex-col justify-center">
                    <div className="space-y-6">
                      <div>
                        <Badge className="bg-white/20 text-white mb-4">Case Study</Badge>
                        <h3 className="text-3xl font-bold mb-4">Black Rock Resort</h3>
                        <p className="text-white/90 text-lg leading-relaxed">
                          A complete digital transformation featuring modern design, mobile optimization, 
                          and seamless booking integration that increased direct bookings by 42%.
                        </p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-white/60 rounded-full mr-3"></div>
                          <span className="text-white/80">Fast loading & mobile optimized</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-white/60 rounded-full mr-3"></div>
                          <span className="text-white/80">Professional property photography</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-white/60 rounded-full mr-3"></div>
                          <span className="text-white/80">Booking system integration</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-white/60 rounded-full mr-3"></div>
                          <span className="text-white/80">SEO optimized</span>
                        </div>
                      </div>

                      <a 
                        href="https://www.blackrockresort.co.za" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block"
                      >
                        <Button 
                          size="lg" 
                          className="bg-white text-emerald hover:bg-white/90 font-semibold group"
                        >
                          <Globe className="w-5 h-5 mr-2" />
                          View Live Website
                          <div className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform">→</div>
                        </Button>
                      </a>
                    </div>
                  </div>
                  
                  <div className="bg-gray-100 p-8 lg:p-12 flex items-center justify-center">
                    <div className="text-center space-y-6">
                      <div className="w-20 h-20 bg-emerald/10 rounded-full flex items-center justify-center mx-auto">
                        <Globe className="w-10 h-10 text-emerald" />
                      </div>
                      <div>
                        <div className="text-4xl font-bold text-emerald mb-2">+42%</div>
                        <p className="text-lg font-semibold text-ink">Booking Increase</p>
                        <p className="text-muted-foreground">Within 3 months of launch</p>
                      </div>
                      <div className="pt-4 border-t border-gray-200">
                        <p className="text-sm text-muted-foreground">
                          blackrockresort.co.za
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-ink mb-6">
                Complete Web Solutions
                <span className="block text-emerald">for Hospitality</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                From stunning designs to search optimization, we create websites that work as hard as you do 
                to fill rooms and calendars.
              </p>
            </div>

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
                      <p className="text-muted-foreground">{service.description}</p>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-emerald rounded-full mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-ink mb-6">
                  Why Choose Our Web Services?
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-emerald/10 rounded-lg flex items-center justify-center mt-1">
                      <Globe className="w-4 h-4 text-emerald" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Hospitality-Focused Design</h3>
                      <p className="text-muted-foreground">Every element is designed to showcase your property and drive bookings.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-emerald/10 rounded-lg flex items-center justify-center mt-1">
                      <Search className="w-4 h-4 text-emerald" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">SEO Built-In</h3>
                      <p className="text-muted-foreground">Your website will rank higher in search results from day one.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-emerald/10 rounded-lg flex items-center justify-center mt-1">
                      <Zap className="w-4 h-4 text-emerald" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Lightning Fast</h3>
                      <p className="text-muted-foreground">Optimized for speed to keep visitors engaged and improve conversions.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-ink mb-6">Ready to Get Started?</h3>
                <p className="text-muted-foreground mb-6">
                  Transform your online presence with a website that works as hard as you do. 
                  Get a free consultation and quote today.
                </p>
                <div className="space-y-4">
                  <a href="tel:+27694922082" className="block">
                    <Button className="w-full">
                      <Phone className="w-4 h-4 mr-2" />
                      Call 069 492 22082
                    </Button>
                  </a>
                  <Link to="/contact#contact-form" className="block">
                    <Button variant="outline" className="w-full">
                      Request Free Quote
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default WebsitesSEO;