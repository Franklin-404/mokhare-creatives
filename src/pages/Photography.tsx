import { useEffect } from 'react';
import { useSEO, SEO_TEMPLATES } from '@/hooks/useSEO';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Camera, Plane, Eye, Image, Video, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBackground from '@/assets/hero-background.jpg';

const Photography = () => {
  // Implement comprehensive SEO
  useSEO(SEO_TEMPLATES.photography);

  const services = [
    {
      icon: Camera,
      title: 'Property Photography',
      description: 'Stunning interior and exterior photography that showcases your accommodation',
      features: ['Interior photography', 'Exterior shots', 'Amenity highlights', 'Guest experience photos']
    },
    {
      icon: Plane,
      title: 'Aerial Photography',
      description: 'Breathtaking drone footage that captures your property from unique perspectives',
      features: ['Drone photography', 'Aerial videography', 'Landscape shots', 'Property overview']
    },
    {
      icon: Video,
      title: 'Video Content',
      description: 'Engaging video content for social media and marketing campaigns',
      features: ['Property tours', 'Social media clips', 'Promotional videos', 'Guest testimonials']
    },
    {
      icon: Eye,
      title: 'Visual Storytelling',
      description: 'Content that tells your unique story and connects with potential guests',
      features: ['Brand storytelling', 'Guest journey mapping', 'Emotional connection', 'Authentic moments']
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
                Photography & Content Services
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Professional Hospitality Photography
                <span className="block text-emerald">Africa - Lodge & Resort</span>
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
                Professional photography and content creation services that showcase your property's unique appeal. 
                Transform your marketing with stunning visuals that tell your story.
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
                    Book Photo Shoot
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-ink mb-6">
                Complete Visual Solutions
                <span className="block text-emerald">for Hospitality</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                From stunning property photography to engaging video content, we create visuals that 
                capture the essence of your hospitality experience.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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

        {/* Process Section */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-ink mb-6">
                Our Photography Process
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                From planning to delivery, we ensure every shot captures your property's best features.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Eye className="w-8 h-8 text-emerald" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Discovery & Planning</h3>
                <p className="text-muted-foreground">
                  We visit your property to understand its unique features and plan the perfect shoot.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Camera className="w-8 h-8 text-emerald" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Professional Shoot</h3>
                <p className="text-muted-foreground">
                  Our team captures stunning photos and videos using professional equipment and techniques.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Image className="w-8 h-8 text-emerald" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Editing & Delivery</h3>
                <p className="text-muted-foreground">
                  Professional editing and retouching to ensure every image perfectly represents your brand.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-emerald text-white">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold mb-6">
                Ready to Showcase Your Property?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Let's create stunning visual content that attracts more guests and increases your bookings. 
                Contact us today for a free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+27694922082">
                  <Button size="lg" className="bg-white text-emerald hover:bg-white/90 font-semibold">
                    <Phone className="w-5 h-5 mr-2" />  
                    Call 069 492 22082
                  </Button>
                </a>
                <Link to="/contact#contact-form">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    Get Free Quote
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Photography;