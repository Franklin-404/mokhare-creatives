import { useEffect } from 'react';
import { useSEO, SEO_TEMPLATES } from '@/hooks/useSEO';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Users, Award, Target } from 'lucide-react';

const About = () => {
  // Implement comprehensive SEO
  useSEO(SEO_TEMPLATES.about);

  const values = [
    {
      icon: Heart,
      title: 'Passion for Hospitality',
      description: 'We understand the unique challenges and opportunities in the hospitality industry because we live and breathe it.'
    },
    {
      icon: Users,
      title: 'Long-term Partnerships',
      description: 'We build lasting relationships with our clients, growing together over years like our 8-year partnership with Fumani Game Lodge.'
    },
    {
      icon: Award,
      title: 'Proven Results',
      description: 'Our track record speaks for itself - from increased bookings to enhanced online presence, we deliver measurable growth.'
    },
    {
      icon: Target,
      title: 'Strategic Focus',
      description: 'Every campaign, every design, every partnership is strategically planned to achieve your specific business goals.'
    }
  ];

  const team = [
    {
      name: 'Founding Team',
      role: 'Hospitality Marketing Specialists',
      description: 'With deep roots in the South African hospitality industry, our team brings years of hands-on experience in lodge marketing, resort promotion, and strategic partnerships.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-b from-muted to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">
                About Mokhare Creatives - Leading Hospitality Marketing Agency Africa
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                We're hospitality marketing specialists who understand your industry because we've been 
                part of it for over 8 years. From game lodges to luxury resorts, we help accommodation 
                providers grow their business through strategic marketing.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">
                    Our Story
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      Mokhare Creatives was born from a deep understanding of the hospitality industry's 
                      unique marketing needs. What started as partnerships with individual lodges has grown 
                      into comprehensive marketing solutions for accommodation providers across South Africa.
                    </p>
                    <p>
                      Our 8-year partnership with Fumani Game Lodge exemplifies our approach - we don't just 
                      deliver campaigns, we build lasting relationships that evolve with your business. Through 
                      social media growth, strategic partnerships, and consistent brand building, we've helped 
                      our clients navigate an ever-changing digital landscape.
                    </p>
                    <p>
                      Today, we work with game lodges, luxury resorts, boutique guesthouses, and everything 
                      in between. Our expertise spans website development, professional photography, social 
                      media management, and strategic partnership development.
                    </p>
                  </div>
                </div>
                <div className="text-center">
                  <img 
                    src="/lovable-uploads/6d9fd116-f80d-4ba8-87ff-fa21a133c5d4.png" 
                    alt="Mokhare Creatives team at Fumani Game Lodge"
                    className="rounded-lg shadow-lg mx-auto max-w-2xl w-full"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">
                What Drives Us
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our values guide every project, every partnership, and every strategy we develop for our clients.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className="text-center group hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-8">
                      <div className="w-16 h-16 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald/20 transition-colors">
                        <Icon className="w-8 h-8 text-emerald" />
                      </div>
                      <h3 className="text-xl font-semibold text-ink mb-4">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">
                Our Team
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Hospitality marketing experts with deep industry knowledge and proven track records.
              </p>
            </div>
            
            <div className="max-w-2xl mx-auto">
              {team.map((member, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-semibold text-ink mb-2">{member.name}</h3>
                    <p className="text-emerald font-medium mb-4">{member.role}</p>
                    <p className="text-muted-foreground">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-emerald text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's grow together
            </h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Ready to start a partnership that will help your hospitality business thrive? 
              Let's discuss how we can work together.
            </p>
            <a href="https://wa.me/27694922082?text=Hi%20Mokhare%20Creatives!%20I'm%20interested%20in%20your%20hospitality%20marketing%20services.%20Could%20we%20schedule%20a%20consultation?" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="bg-white text-emerald hover:bg-white/90">
                Start the Conversation
              </Button>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;