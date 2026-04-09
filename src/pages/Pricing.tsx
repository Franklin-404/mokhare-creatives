import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  useEffect(() => {
    document.title = 'Pricing - Mokhare Creatives | Transparent Hospitality Marketing Costs';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Transparent pricing for hospitality marketing services. Website design from R15,000, social media management from R3,500/month, photography from R8,000.');
    }
  }, []);

  const packages = [
    {
      name: 'Starter Package',
      price: 'R8,500',
      period: 'one-time',
      description: 'Perfect for small guesthouses and B&Bs getting started with digital marketing',
      features: [
        'Basic website audit & optimization',
        'Google My Business setup',
        'Social media account creation',
        'Basic SEO optimization',
        '1 month of social content',
        'Email support'
      ],
      popular: false
    },
    {
      name: 'Growth Package',
      price: 'R15,000',
      period: 'one-time setup + R4,500/month',
      description: 'Most popular choice for lodges and resorts serious about growth',
      features: [
        'Custom website design & development',
        'Professional property photography',
        'Social media management',
        'SEO & local search optimization',
        'Monthly analytics reports',
        'Strategic partnership assistance',
        'Priority support'
      ],
      popular: true
    },
    {
      name: 'Premium Package',
      price: 'R35,000',
      period: 'one-time setup + R8,500/month',
      description: 'Comprehensive solution for luxury resorts and established properties',
      features: [
        'Everything in Growth Package',
        'Advanced website features & booking integration',
        'Extensive photo & video shoot',
        'Complete brand identity development',
        'Paid advertising management',
        'PR & media outreach',
        'Quarterly strategy reviews',
        '24/7 support'
      ],
      popular: false
    }
  ];

  const addOnServices = [
    { service: 'Additional Photography Day', price: 'R5,000' },
    { service: 'Video Production (1-3 minutes)', price: 'R12,000' },
    { service: 'Drone Photography/Video', price: 'R3,500' },
    { service: 'Brand Identity Design', price: 'R8,000' },
    { service: 'Paid Advertising Setup', price: 'R2,500' },
    { service: 'E-commerce Integration', price: 'R6,000' },
    { service: 'Multi-language Website', price: 'R4,500' },
    { service: 'Advanced Analytics Setup', price: 'R1,500' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-b from-muted to-background">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">
              Transparent Pricing
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              No hidden fees, no surprises. Choose the package that fits your hospitality business needs 
              and budget. All prices include VAT.
            </p>
          </div>
        </section>

        {/* Pricing Packages */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {packages.map((pkg, index) => (
                <Card key={index} className={`relative ${pkg.popular ? 'ring-2 ring-emerald shadow-lg scale-105' : ''}`}>
                  {pkg.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-emerald">
                      <Star className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  )}
                  
                  <CardHeader className="text-center pb-6">
                    <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-emerald">{pkg.price}</span>
                      <span className="text-muted-foreground ml-2">/ {pkg.period}</span>
                    </div>
                    <CardDescription className="mt-4">{pkg.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <Check className="w-5 h-5 text-emerald mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <a href="https://wa.me/27694922082?text=Hi%20Mokhare%20Creatives!%20I'm%20interested%20in%20your%20hospitality%20marketing%20services.%20Could%20we%20schedule%20a%20consultation?" target="_blank" rel="noopener noreferrer">
                      <Button 
                        className="w-full" 
                        variant={pkg.popular ? "default" : "outline"}
                        size="lg"
                      >
                        Get Started
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Add-on Services */}
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center text-ink mb-8">Add-on Services</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Customize Your Package</CardTitle>
                  <CardDescription>
                    Need something specific? Add these services to any package or book them individually.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {addOnServices.map((addon, index) => (
                      <div key={index} className="flex justify-between items-center p-4 bg-muted rounded-lg">
                        <span className="font-medium">{addon.service}</span>
                        <span className="text-emerald font-semibold">{addon.price}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-ink mb-12">Pricing FAQ</h2>
            <div className="max-w-3xl mx-auto space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-3">Do you offer payment plans?</h3>
                <p className="text-muted-foreground">
                  Yes, we offer flexible payment plans for larger projects. Setup fees can be split into 2-3 payments, 
                  and monthly services are billed monthly in advance.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">What's included in ongoing monthly fees?</h3>
                <p className="text-muted-foreground">
                  Monthly fees cover social media management, content creation, SEO monitoring, performance reporting, 
                  website maintenance, and ongoing support. No additional charges for regular updates.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Can I cancel my monthly service?</h3>
                <p className="text-muted-foreground">
                  Monthly services require a 3-month minimum commitment, after which you can cancel with 30 days notice. 
                  One-time setup work and completed projects are non-refundable.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Do you provide cost estimates for custom projects?</h3>
                <p className="text-muted-foreground">
                  Absolutely. Every project gets a detailed proposal with transparent pricing. We'll never surprise you 
                  with hidden costs - everything is agreed upon upfront.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-emerald text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to invest in your growth?
            </h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Get a free consultation and custom proposal tailored to your hospitality business needs and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/27694922082?text=Hi%20Mokhare%20Creatives!%20I'm%20interested%20in%20your%20hospitality%20marketing%20services.%20Could%20we%20schedule%20a%20consultation?" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary" className="bg-white text-emerald hover:bg-white/90">
                  Get Free Consultation
                </Button>
              </a>
              <Link to="/work">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald">
                  View Our Work
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;