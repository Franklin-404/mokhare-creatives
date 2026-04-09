import { useEffect } from 'react';
import { useSEO, SEO_TEMPLATES } from '@/hooks/useSEO';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ImageTile from '@/components/ui/ImageTile';
import { ArrowRight, TrendingUp, Users, Award, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import fumaniImage from '/lovable-uploads/1fff1e2a-6a5c-4fa4-a3c0-506eb13d6650.png';
import sangoImage from '/lovable-uploads/b95b3bad-294a-4bb4-9e76-010bfe175648.png';
import blackRockImage from '/lovable-uploads/dc6e261f-10ed-4178-a5fe-71feee93d63d.png';

const Work = () => {
  // Implement comprehensive SEO
  useSEO(SEO_TEMPLATES.work);

  const caseStudies = [
    {
      title: 'Fumani Game Lodge',
      image: blackRockImage,
      description: '8-year partnership delivering consistent growth through strategic social media and partnerships',
      category: 'Game Lodge',
      duration: '8+ Years',
      tags: ['Social Media', 'Strategic Partnerships', 'Brand Management'],
      keyMetric: '30,000+ Followers',
      metricIcon: Users,
      highlights: [
        { label: 'Social Growth', value: '30,000+ Followers' },
        { label: 'Growth Period', value: '8 months' },
        { label: 'Campaign ROI', value: '3.2x Average' },
        { label: 'Partnership Duration', value: '8+ Years' }
      ],
      challenge: 'Fumani needed consistent digital presence and strategic partnerships to compete in the competitive Kruger area game lodge market.',
      solution: 'We developed a comprehensive 8-year strategy focusing on authentic storytelling, strategic partnerships with tour operators, and engaging social media content showcasing their unique wildlife experiences.',
      results: 'Sustained growth in bookings, strong social media presence, and valuable industry partnerships that continue to drive referrals.'
    },
    {
      title: 'Black Rock Resort',
      image: fumaniImage,
      description: 'Complete digital transformation with modern website and professional photography',
      category: 'Village Resort',
      duration: '6 Months',
      tags: ['Website Design', 'Photography', 'Digital Strategy'],
      keyMetric: '+42% Bookings',
      metricIcon: TrendingUp,
      highlights: [
        { label: 'Conversion Rate', value: '+42% Bookings' },
        { label: 'Website Speed', value: '<1.8s Load Time' },
        { label: 'Mobile Optimization', value: '100% Responsive' },
        { label: 'Photo Shoot', value: '150+ Images' }
      ],
      challenge: 'Black Rock Resort needed a modern web presence that reflected their premium positioning and showcased their stunning mountain location.',
      solution: 'We created a fast, mobile-responsive website paired with a comprehensive photography shoot covering all property aspects, from aerial views to intimate interior details.',
      results: 'Dramatic improvement in online presence, faster loading times, and increased direct bookings through improved user experience.'
    },
    {
      title: 'Sango Resort',
      image: sangoImage,
      description: 'Social media platform creation and strategic partnership development',
      category: 'Golf Estate Villa',
      duration: '12 Months',
      tags: ['Social Media Setup', 'Content Strategy', 'Partnerships'],
      keyMetric: '5+ Partnerships',
      metricIcon: Award,
      highlights: [
        { label: 'Partnership Deals', value: '5+ Strategic Partners' },
        { label: 'Partners', value: 'SABC, Groove Cartel, Limpopo Tourism Podcast, Limpopo Tourism Agency' },
        { label: 'Engagement Rate', value: '8.4% Average' },
        { label: 'Platform Launch', value: 'Instagram & Facebook' }
      ],
      challenge: 'Sango Resort was new to social media and needed to establish their digital presence while building industry relationships.',
      solution: 'We built their social media presence from the ground up, creating engaging content strategies and facilitating strategic partnerships with local tour operators and travel agencies.',
      results: 'Strong initial social media growth, established industry relationships, and a clear digital marketing foundation for continued growth.'
    }
  ];

  const stats = [
    { number: '3+', label: 'Properties Helped', icon: Award },
    { number: '8', label: 'Years Experience', icon: Calendar },
    { number: '42%', label: 'Avg. Booking Increase', icon: TrendingUp },
    { number: '98%', label: 'Client Satisfaction', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald/5 via-background to-muted/50" />
          <div className="relative container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <Badge variant="outline" className="mb-6 px-4 py-2 text-emerald border-emerald/30">
                Portfolio Showcase
              </Badge>
              <h1 className="text-display mb-6 bg-gradient-to-r from-ink to-emerald bg-clip-text text-transparent">
                Hospitality Marketing Case Studies & Portfolio - Mokhare Creatives Africa
              </h1>
              <p className="text-subtitle mb-8 max-w-3xl mx-auto">
                Discover how we've transformed hospitality businesses across South Africa with strategic marketing, 
                stunning visuals, and data-driven results that speak for themselves.
              </p>
              
              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
                {stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                        <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-emerald" />
                      </div>
                      <div className="text-lg sm:text-2xl font-bold text-ink">{stat.number}</div>
                      <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:gap-16">
              {caseStudies.map((study, index) => {
                const MetricIcon = study.metricIcon;
                const isEven = index % 2 === 0;
                
                return (
                  <Card key={index} className="group overflow-hidden border-0 shadow-[var(--shadow-elegant)] hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white to-muted/20">
                    <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                      {/* Image Section */}
                      <div className={`relative overflow-hidden ${!isEven ? 'lg:col-start-2' : ''}`}>
                        <ImageTile
                          src={study.image}
                          alt={`${study.title} - hospitality marketing case study`}
                          aspect="video"
                          rounded="none"
                          hoverZoom={true}
                          overlay={false}
                          className="h-full min-h-[400px] lg:min-h-[500px]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        
                        {/* Floating Metric */}
                        <div className="absolute top-3 sm:top-6 right-3 sm:right-6 bg-white/95 backdrop-blur-sm rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-lg max-w-[140px] sm:max-w-none">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-emerald/10 rounded-lg flex items-center justify-center flex-shrink-0">
                              <MetricIcon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm sm:text-xl font-bold text-ink leading-tight">{study.keyMetric}</div>
                              <div className="text-xs text-muted-foreground">Key Result</div>
                            </div>
                          </div>
                        </div>

                        {/* Category Badge */}
                        <div className="absolute top-3 sm:top-6 left-3 sm:left-6">
                          <Badge className="bg-emerald text-white text-xs sm:text-sm">
                            {study.category}
                          </Badge>
                        </div>
                      </div>
                      
                      {/* Content Section */}
                      <div className={`p-6 sm:p-8 lg:p-12 flex flex-col justify-center ${!isEven ? 'lg:col-start-1' : ''}`}>
                        <div className="flex items-center gap-2 mb-3 sm:mb-4">
                          <Calendar className="w-4 h-4 text-emerald" />
                          <span className="text-sm text-emerald font-medium">{study.duration}</span>
                        </div>
                        
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-ink mb-3 sm:mb-4 group-hover:text-emerald transition-colors duration-300">
                          {study.title}
                        </h3>
                        
                        <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                          {study.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                          {study.tags.map((tag, idx) => (
                            <Badge key={idx} variant="outline" className="border-emerald/30 text-emerald text-xs sm:text-sm">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Metrics Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                          {study.highlights.map((highlight, idx) => (
                            <div key={idx} className="bg-muted/50 rounded-lg p-3 sm:p-4 text-center">
                              <div className="text-sm sm:text-lg font-bold text-emerald leading-tight break-words">{highlight.value}</div>
                              <div className="text-xs text-muted-foreground mt-1">{highlight.label}</div>
                            </div>
                          ))}
                        </div>

                        {/* CTA */}
                        <a href="tel:+27694922082" className="block">
                          <Button className="group/btn w-full bg-emerald hover:bg-emerald-dark text-white py-3 sm:py-4">
                            Book Strategy Call
                            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </a>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Results Overview */}
        <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-emerald via-emerald-dark to-emerald">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto text-white">
              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-4 sm:mb-6">
                Ready to Join These Success Stories?
              </h2>
              <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-white/90">
                Every hospitality business has unique challenges. Let's discuss how our proven strategies 
                can transform your property into the next standout success.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <a href="tel:+27694922082" className="w-full sm:w-auto">
                  <Button size="lg" className="bg-white text-emerald hover:bg-white/90 font-semibold w-full sm:w-auto">
                    Book Strategy Call
                  </Button>
                </a>
                <Link to="/services" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:border-white/50 w-full sm:w-auto">
                    View Our Services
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

export default Work;