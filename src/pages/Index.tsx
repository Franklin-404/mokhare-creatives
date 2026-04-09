import { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ClientsCarousel from '@/components/ClientsCarousel';
import FinalCTA from '@/components/FinalCTA';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import ImageTile from '@/components/ui/ImageTile';
import { useSEO, SEO_TEMPLATES } from '@/hooks/useSEO';
import { 
  Play, 
  ArrowRight, 
  Phone, 
  Globe, 
  Camera, 
  Search, 
  Share2, 
  MessageCircle,
  TrendingUp,
  Users,
  Award,
  Clock,
  Star,
  CheckCircle,
  Sparkles,
  Target,
  BarChart3
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBackground from '@/assets/hero-background.jpg';

const Index = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Implement comprehensive SEO
  useSEO(SEO_TEMPLATES.homepage);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    {
      icon: TrendingUp,
      value: '+38%',
      label: 'Booking Increase',
      description: 'Average growth in direct bookings'
    },
    {
      icon: Users,
      value: '3+',
      label: 'Properties',
      description: 'Hospitality brands transformed'
    },
    {
      icon: Award,
      value: '8+ yrs',
      label: 'Experience',
      description: 'Proven hospitality expertise'
    }
  ];

  const services = [
    {
      icon: Globe,
      title: 'Websites & SEO',
      description: 'Conversion-focused websites that turn visitors into bookings.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Camera,
      title: 'Photography & Content',
      description: 'Stunning visuals that showcase your property\'s unique appeal.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Share2,
      title: 'Marketing Campaigns',
      description: 'Targeted ads and social campaigns that drive direct bookings.',
      gradient: 'from-emerald-500 to-teal-500'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Owner, Fumani Game Lodge',
      content: 'Our 8-year partnership with Mokhare has been transformative. They understand hospitality like no other agency.',
      rating: 5,
      image: '/lovable-uploads/1fff1e2a-6a5c-4fa4-a3c0-506eb13d6650.png'
    },
    {
      name: 'Mr. Leepile',
      role: 'Owner, Black Rock Resort',
      content: 'The website Mokhare Creatives designed for us exceeded all expectations. It\'s fast, beautiful, and perfectly showcases our property. Since launching, our direct bookings have increased by 47% and we\'re finally ranking at the top of Google searches.',
      rating: 5,
      image: '/lovable-uploads/dc6e261f-10ed-4178-a5fe-71feee93d63d.png'
    }
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navigation />
      
      <main>
        {/* Hero Section - Redesigned */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
          {/* Animated Background */}
          <div className="absolute inset-0 z-10">
            <ImageTile
              src={heroBackground}
              alt="Luxury hospitality interior"
              aspect="auto"
              rounded="none"
              hoverZoom={false}
              overlay={false}
              className="w-full h-full scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-emerald/20 via-transparent to-transparent"></div>
            
            {/* Floating Elements */}
            <div className="absolute top-20 left-4 md:left-10 w-20 h-20 md:w-32 md:h-32 bg-emerald/10 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-20 right-4 md:right-10 w-32 h-32 md:w-48 md:h-48 bg-emerald/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
          </div>

          {/* Content */}
          <div className={`relative z-20 container mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="max-w-4xl mx-auto px-4">
              {/* Premium Badge */}
              <div className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-medium mb-6 sm:mb-8 hover:bg-white/20 transition-all duration-300">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-emerald flex-shrink-0" />
                <span className="text-center">Premier Hospitality Marketing</span>
                <Badge className="ml-2 bg-emerald text-white text-xs hidden md:inline-flex">Trusted by leading brands</Badge>
              </div>

              {/* Main Headline - SEO Optimized */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-playfair font-bold text-white mb-4 sm:mb-6 md:mb-8 leading-tight">
                Lodge Website Design & Marketing in 
                <span className="block bg-gradient-to-r from-emerald to-emerald-light bg-clip-text text-transparent mt-2">
                  Limpopo
                </span>
              </h1>

              {/* Subtitle - SEO Enhanced */}
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-12 lg:mb-16 leading-relaxed">
                Premium hospitality marketing for African lodges, resorts & hotels. Our websites, SEO, photography & campaigns 
                <span className="text-emerald font-semibold block sm:inline"> increase direct bookings by 38%+</span> - serving South Africa, Botswana, Namibia & beyond.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-4 justify-center items-center mb-6 sm:mb-8 md:mb-12 lg:mb-16">
                <a href="tel:+27694922082" className="w-full sm:w-auto">
                  <Button size="lg" className="btn-hero w-full sm:w-auto px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 text-sm sm:text-base md:text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-xl">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                    <span className="truncate">Book Free Strategy Call</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 flex-shrink-0" />
                  </Button>
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="text-white/60 text-xs sm:text-sm">
                <p className="mb-3 sm:mb-4 md:mb-6 font-medium">Trusted by hospitality leaders</p>
                <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-2 sm:gap-4 opacity-70">
                  <Link to="/work" className="text-xs font-medium py-1 hover:text-emerald transition-colors cursor-pointer">
                    Fumani Lodge
                  </Link>
                  <Link to="/work" className="text-xs font-medium py-1 hover:text-emerald transition-colors cursor-pointer">
                    Black Rock Resort
                  </Link>
                  <Link to="/work" className="text-xs font-medium py-1 hover:text-emerald transition-colors cursor-pointer">
                    Sango Resorts
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-emerald rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </section>

        {/* Stats Section - Redesigned */}
        <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-muted via-background to-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-ink mb-4 sm:mb-6">
                Results that Grow Direct Bookings for Lodges & Guesthouses
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                We deliver measurable growth for hospitality businesses.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white">
                    <CardContent className="p-6 sm:p-8 text-center">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald to-emerald-light rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-105 transition-transform duration-300">
                        <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                      </div>
                      <div className="text-3xl sm:text-4xl font-bold text-emerald mb-2">
                        {stat.value}
                      </div>
                      <div className="text-base sm:text-lg font-semibold text-ink mb-2">
                        {stat.label}
                      </div>
                       <p className="text-sm text-muted-foreground">
                         {stat.label === 'Booking Increase' ? 'Achieved by clients — results vary' : stat.description}
                       </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Clients Section */}
        <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-muted/50 to-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-ink mb-4">
                Trusted by Hospitality Brands in Limpopo & SA
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Building long-term partnerships that deliver sustained growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <ImageTile
                    src="/src/assets/clients/fumani-lodge.jpg"
                    alt="Fumani Lodge website design - Limpopo"
                    aspect="video"
                    rounded="lg"
                    className="mb-4"
                  />
                  <h3 className="text-xl font-semibold text-ink mb-2">Fumani Lodge</h3>
                  <p className="text-muted-foreground text-sm mb-4">8+ year partnership delivering sustained growth and digital marketing excellence.</p>
                  <Link to="/work" className="text-emerald hover:text-emerald-dark font-medium text-sm">View Case Study →</Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <ImageTile
                    src="/src/assets/clients/black-rock.jpg"
                    alt="Black Rock Resort website design - Limpopo"
                    aspect="video"
                    rounded="lg"
                    className="mb-4"
                  />
                  <h3 className="text-xl font-semibold text-ink mb-2">Black Rock Resort</h3>
                  <p className="text-muted-foreground text-sm mb-4">47% increase in direct bookings with fast, SEO-optimized website design.</p>
                  <Link to="/work" className="text-emerald hover:text-emerald-dark font-medium text-sm">View Case Study →</Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <ImageTile
                    src="/src/assets/clients/sango-resort.jpg"
                    alt="Sango Resort website design - Limpopo"
                    aspect="video"
                    rounded="lg"
                    className="mb-4"
                  />
                  <h3 className="text-xl font-semibold text-ink mb-2">Sango Resort</h3>
                  <p className="text-muted-foreground text-sm mb-4">Complete digital transformation with modern website and marketing systems.</p>
                  <Link to="/work" className="text-emerald hover:text-emerald-dark font-medium text-sm">View Case Study →</Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Services Section - Redesigned */}
        <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-ink mb-4 sm:mb-6">
                Websites, SEO & WhatsApp Booking Bots
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                Complete marketing solutions for hospitality brands.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 overflow-hidden bg-white">
                    <CardContent className="p-0">
                      {/* Gradient Header */}
                      <div className={`bg-gradient-to-br ${service.gradient} p-6 sm:p-8 text-white relative overflow-hidden`}>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                        <div className="relative z-10">
                          <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 mb-3 sm:mb-4" />
                          <h3 className="text-lg sm:text-xl font-bold">{service.title}</h3>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="p-6 sm:p-8">
                        <p className="text-muted-foreground mb-4 sm:mb-6 text-base sm:text-lg leading-relaxed">
                          {service.description}
                        </p>
                        
                        <Link to={service.title === 'Websites & SEO' ? '/websites-seo' : service.title === 'Photography & Content' ? '/photography' : '/services'}>
                          <Button variant="ghost" className="text-emerald hover:text-emerald-dark hover:bg-emerald/10 p-0 group/btn">
                            Learn more
                            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="text-center mt-12 sm:mt-16">
              <Link to="/services">
                <Button size="lg" className="btn-hero px-8 sm:px-10 py-3 sm:py-4 text-base sm:text-lg">
                  <Target className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Explore All Services
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials Section - Compact */}
        <section className="py-12 sm:py-16 md:py-20 bg-emerald text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold mb-4">
                Client success stories
              </h2>
            </div>

            <div className="max-w-4xl mx-auto">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
                <CardContent className="p-6 sm:p-8 text-center">
                  <div className="flex justify-center mb-3 sm:mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-base sm:text-lg md:text-xl mb-4 sm:mb-6 leading-relaxed max-w-3xl mx-auto">
                    "The website Mokhare Creatives designed for us exceeded all expectations. It's fast, beautiful, and perfectly showcases our property. Since launching, our direct bookings have increased by 47% and we're finally ranking at the top of Google searches. The professional photography they did really brings our resort to life online."
                  </blockquote>
                  <div className="font-semibold text-sm sm:text-base">Mr. Leepile, Owner - Black Rock Resort</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 sm:py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-ink mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Everything you need to know about our lodge marketing services.
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              <Card className="group">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-ink mb-3">How do you increase direct bookings?</h3>
                  <p className="text-muted-foreground">We build fast, SEO-optimized websites with integrated WhatsApp booking systems, combined with targeted marketing campaigns that drive qualified traffic directly to your property.</p>
                </CardContent>
              </Card>

              <Card className="group">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-ink mb-3">What's included in a R5,000 site?</h3>
                  <p className="text-muted-foreground">A mobile-responsive website with up to 5 pages, SEO optimization, contact forms, gallery integration, and basic WhatsApp booking functionality. Perfect for small lodges and guesthouses.</p>
                </CardContent>
              </Card>

              <Card className="group">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-ink mb-3">Do you integrate WhatsApp bookings?</h3>
                  <p className="text-muted-foreground">Yes, we integrate WhatsApp Business API for seamless guest communication and booking inquiries. This allows guests to book directly through WhatsApp, reducing dependency on OTAs.</p>
                </CardContent>
              </Card>

              <Card className="group">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-ink mb-3">How long does a build take?</h3>
                  <p className="text-muted-foreground">Standard websites take 2-4 weeks, including content creation and photography. Complex projects with custom features may take 4-6 weeks. We'll provide a clear timeline during consultation.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
};

export default Index;