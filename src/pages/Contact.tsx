import { useEffect } from 'react';
import { useSEO, SEO_TEMPLATES } from '@/hooks/useSEO';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';

const Contact = () => {
  // Implement comprehensive SEO  
  useSEO(SEO_TEMPLATES.contact);

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '069 492 22082',
      description: 'Call us directly for immediate assistance'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'mokharecreatives@gmail.com',
      description: 'Send us a message and we\'ll respond within 24 hours'
    },
    {
      icon: MapPin,
      title: 'Location',
      details: 'Kempton Park, South Africa',
      description: 'Serving hospitality businesses nationwide'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: 'Mon - Fri: 8:00 - 17:00',
      description: 'Weekend consultations by appointment'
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
              Contact Mokhare Creatives - Free Hospitality Marketing Consultation
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Ready to grow your hospitality business? Let's discuss how we can help you attract more guests, 
              increase bookings, and build lasting partnerships.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-ink mb-6">Let's Start a Conversation</h2>
                  <p className="text-muted-foreground mb-8">
                    Whether you're a game lodge looking to increase bookings, a resort needing a website refresh, 
                    or a guesthouse wanting to build your social media presence, we're here to help.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    return (
                      <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className="w-10 h-10 bg-emerald/10 rounded-lg flex items-center justify-center group-hover:bg-emerald/20 transition-colors">
                              <Icon className="w-5 h-5 text-emerald" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-ink mb-1">{info.title}</h3>
                              <p className="text-emerald font-medium mb-1">{info.details}</p>
                              <p className="text-sm text-muted-foreground">{info.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                {/* Quick Links */}
                <Card className="bg-emerald text-white">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Quick Connect
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-white/90">
                      Need immediate assistance? Connect with us instantly via WhatsApp or schedule a call.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a href="https://wa.me/27694922082?text=Hi%20Mokhare%20Creatives!%20I'm%20interested%20in%20learning%20more%20about%20your%20hospitality%20marketing%20services.%20Could%20we%20schedule%20a%20consultation?" target="_blank" rel="noopener noreferrer">
                        <Button variant="secondary" className="bg-white text-emerald hover:bg-white/90">
                          WhatsApp Us
                        </Button>
                      </a>
                      <a href="tel:+27694922082">
                      <Button variant="outline" className="border-white text-white hover:bg-white hover:text-emerald">
                        Schedule a Call
                      </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <Card id="contact-form">
                <CardHeader>
                  <CardTitle className="text-2xl">Send us a Message</CardTitle>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you within 24 hours with a customized proposal.
                  </p>
                </CardHeader>
                <CardContent>
                  <form 
                    className="space-y-6"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const formData = new FormData(e.target as HTMLFormElement);
                      const firstName = formData.get('firstName');
                      const lastName = formData.get('lastName');
                      const email = formData.get('email');
                      const phone = formData.get('phone');
                      const business = formData.get('business');
                      const services = formData.get('services');
                      const message = formData.get('message');
                      
                      const subject = `Marketing Inquiry from ${firstName} ${lastName}`;
                      const body = `Hi Mokhare Creatives,

I would like to discuss your hospitality marketing services.

Business Details:
Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}
Business Name: ${business}
Services Needed: ${services}

Project Details:
${message}

Looking forward to hearing from you!

Best regards,
${firstName} ${lastName}`;

                      window.location.href = `mailto:mokharecreatives@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                    }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" name="firstName" placeholder="John" required />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" name="lastName" placeholder="Smith" required />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" name="email" type="email" placeholder="john@example.com" required />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" name="phone" type="tel" placeholder="+27 82 XXX XXXX" />
                    </div>
                    
                    <div>
                      <Label htmlFor="business">Business Name</Label>
                      <Input id="business" name="business" placeholder="Your Lodge/Resort/Guesthouse Name" required />
                    </div>
                    
                    <div>
                      <Label htmlFor="services">Services Needed</Label>
                      <select name="services" className="w-full p-2 border border-input rounded-md bg-background">
                        <option value="">Select primary service interest</option>
                        <option value="website">Website Design & Development</option>
                        <option value="photography">Professional Photography</option>
                        <option value="social-media">Social Media Management</option>
                        <option value="seo">SEO & Digital Marketing</option>
                        <option value="branding">Brand Identity</option>
                        <option value="partnerships">Strategic Partnerships</option>
                        <option value="full-package">Complete Marketing Package</option>
                      </select>
                    </div>
                    
                    <div>
                      <Label htmlFor="message">Project Details</Label>
                      <Textarea 
                        id="message" 
                        name="message"
                        placeholder="Tell us about your business and what you're hoping to achieve..."
                        rows={4}
                        required 
                      />
                    </div>
                    
                    <Button type="submit" className="w-full" size="lg">
                      Send Message
                    </Button>
                    
                    <p className="text-sm text-muted-foreground text-center">
                      By submitting this form, you agree to our privacy policy and terms of service.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ/Additional Info */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-ink mb-6">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div>
                <h3 className="font-semibold mb-2">How quickly can you start?</h3>
                <p className="text-muted-foreground text-sm">
                  Most projects can begin within 1–2 weeks of agreement.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Do you work nationwide?</h3>
                <p className="text-muted-foreground text-sm">
                  Yes, we serve hospitality businesses across South Africa, with virtual consultations available.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">What's included in consultation?</h3>
                <p className="text-muted-foreground text-sm">
                  Free 30-minute consultation includes market analysis, strategy recommendations, and project proposal.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;