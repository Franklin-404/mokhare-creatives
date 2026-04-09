import logoImg from '@/assets/logos/mokhare-creatives-logo.png';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const quickLinks = [
    { label: 'Services', href: '/services' },
    { label: 'Case Studies', href: '/work' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About Us', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' }
  ];

  const services = [
    { label: 'Website Design', href: '/websites-seo' },
    { label: 'Photography', href: '/photography' },
    { label: 'SEO Services', href: '/websites-seo' },
    { label: 'Social Media', href: '/services' },
    { label: 'Paid Advertising', href: '/services' },
    { label: 'WhatsApp Booking', href: '/services' }
  ];

  const resources = [
    { label: 'Marketing Playbook', href: '#' },
    { label: 'Industry Reports', href: '#' },
    { label: 'Free Tools', href: '#' },
    { label: 'Webinars', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' }
  ];

  return (
    <footer className="bg-ink text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-2">Stay ahead of the curve</h3>
              <p className="text-white/70">
                Get weekly insights on hospitality marketing trends, tips, and strategies delivered to your inbox.
              </p>
            </div>
            <div className="flex gap-3">
              <form 
                className="flex gap-3 flex-1"
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target as HTMLFormElement);
                  const email = formData.get('email');
                  
                  if (email) {
                    const subject = 'Newsletter Subscription Request';
                    const body = `Hi Mokhare Creatives,

I would like to subscribe to your hospitality marketing newsletter.

Email: ${email}

Please add me to your mailing list for weekly insights on hospitality marketing trends, tips, and strategies.

Thank you!`;

                    window.location.href = `mailto:mokharecreatives@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                  }
                }}
              >
                <Input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 flex-1"
                  required
                />
                <Button type="submit" className="bg-emerald hover:bg-emerald-light px-6">
                  <Mail className="w-4 h-4 mr-2" />
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <img src={logoImg} alt="Mokhare Creatives logo" className="w-10 h-10 rounded-lg" />
              <div className="ml-3">
                <span className="text-lg font-semibold">Mokhare Creatives</span>
              </div>
            </div>
            <p className="text-white/70 mb-6 max-w-md">
              Hospitality marketing specialists helping lodges, resorts, and guesthouses 
              increase direct bookings through proven digital strategies.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-sm text-white/70">
                <Phone className="w-4 h-4 mr-3 text-emerald" />
                069 492 22082
              </div>
              <div className="flex items-center text-sm text-white/70">
                <Mail className="w-4 h-4 mr-3 text-emerald" />
                mokharecreatives@gmail.com
              </div>
              <div className="flex items-center text-sm text-white/70">
                <MapPin className="w-4 h-4 mr-3 text-emerald" />
                Kempton Park, South Africa
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-emerald transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.href}
                    className="text-white/70 hover:text-emerald transition-colors duration-200 text-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-white/70 mb-4 md:mb-0">
              © 2024 Mokhare Creatives. All rights reserved.
            </div>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a href="#" className="text-white/70 hover:text-emerald transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/70 hover:text-emerald transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/70 hover:text-emerald transition-colors duration-200">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/70 hover:text-emerald transition-colors duration-200">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <a href="https://wa.me/27694922082?text=Hi%20Mokhare%20Creatives!%20I'm%20interested%20in%20your%20hospitality%20marketing%20services.%20Can%20we%20chat?" target="_blank" rel="noopener noreferrer" className="fixed bottom-20 right-6 z-50">
        <Button
          size="lg"
          className="bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.109"/>
          </svg>
        </Button>
      </a>
    </footer>
  );
};

export default Footer;