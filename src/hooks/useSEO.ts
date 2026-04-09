import { useEffect } from 'react';

interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  structuredData?: any;
  hreflang?: { [key: string]: string };
  noIndex?: boolean;
  breadcrumbs?: Array<{ name: string; url: string }>;
}

export const useSEO = (seoData: SEOData) => {
  useEffect(() => {
    // Set page title
    document.title = seoData.title;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]') || document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    metaDescription.setAttribute('content', seoData.description);
    if (!document.querySelector('meta[name="description"]')) {
      document.head.appendChild(metaDescription);
    }

    // Update keywords
    if (seoData.keywords) {
      const metaKeywords = document.querySelector('meta[name="keywords"]') || document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      metaKeywords.setAttribute('content', seoData.keywords);
      if (!document.querySelector('meta[name="keywords"]')) {
        document.head.appendChild(metaKeywords);
      }
    }

    // Set canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = seoData.canonical || window.location.href;

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]') || document.createElement('meta');
    ogTitle.setAttribute('property', 'og:title');
    ogTitle.setAttribute('content', seoData.title);
    if (!document.querySelector('meta[property="og:title"]')) {
      document.head.appendChild(ogTitle);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') || document.createElement('meta');
    ogDescription.setAttribute('property', 'og:description');
    ogDescription.setAttribute('content', seoData.description);
    if (!document.querySelector('meta[property="og:description"]')) {
      document.head.appendChild(ogDescription);
    }

    const ogType = document.querySelector('meta[property="og:type"]') || document.createElement('meta');
    ogType.setAttribute('property', 'og:type');
    ogType.setAttribute('content', seoData.ogType || 'website');
    if (!document.querySelector('meta[property="og:type"]')) {
      document.head.appendChild(ogType);
    }

    const ogUrl = document.querySelector('meta[property="og:url"]') || document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    ogUrl.setAttribute('content', seoData.canonical || window.location.href);
    if (!document.querySelector('meta[property="og:url"]')) {
      document.head.appendChild(ogUrl);
    }

    // Add OG image
    if (seoData.ogImage) {
      const ogImg = document.querySelector('meta[property="og:image"]') || document.createElement('meta');
      ogImg.setAttribute('property', 'og:image');
      ogImg.setAttribute('content', seoData.ogImage);
      if (!document.querySelector('meta[property="og:image"]')) {
        document.head.appendChild(ogImg);
      }

      const ogImgWidth = document.querySelector('meta[property="og:image:width"]') || document.createElement('meta');
      ogImgWidth.setAttribute('property', 'og:image:width');
      ogImgWidth.setAttribute('content', '1200');
      if (!document.querySelector('meta[property="og:image:width"]')) {
        document.head.appendChild(ogImgWidth);
      }

      const ogImgHeight = document.querySelector('meta[property="og:image:height"]') || document.createElement('meta');
      ogImgHeight.setAttribute('property', 'og:image:height');
      ogImgHeight.setAttribute('content', '630');
      if (!document.querySelector('meta[property="og:image:height"]')) {
        document.head.appendChild(ogImgHeight);
      }
    }

    // Update Twitter Card tags
    const twitterCard = document.querySelector('meta[name="twitter:card"]') || document.createElement('meta');
    twitterCard.setAttribute('name', 'twitter:card');
    twitterCard.setAttribute('content', 'summary_large_image');
    if (!document.querySelector('meta[name="twitter:card"]')) {
      document.head.appendChild(twitterCard);
    }

    const twitterTitle = document.querySelector('meta[name="twitter:title"]') || document.createElement('meta');
    twitterTitle.setAttribute('name', 'twitter:title');
    twitterTitle.setAttribute('content', seoData.title);
    if (!document.querySelector('meta[name="twitter:title"]')) {
      document.head.appendChild(twitterTitle);
    }

    const twitterDescription = document.querySelector('meta[name="twitter:description"]') || document.createElement('meta');
    twitterDescription.setAttribute('name', 'twitter:description');
    twitterDescription.setAttribute('content', seoData.description);
    if (!document.querySelector('meta[name="twitter:description"]')) {
      document.head.appendChild(twitterDescription);
    }

    if (seoData.ogImage) {
      const twitterImage = document.querySelector('meta[name="twitter:image"]') || document.createElement('meta');
      twitterImage.setAttribute('name', 'twitter:image');
      twitterImage.setAttribute('content', seoData.ogImage);
      if (!document.querySelector('meta[name="twitter:image"]')) {
        document.head.appendChild(twitterImage);
      }
    }

    // Add robots meta tag
    const robots = document.querySelector('meta[name="robots"]') || document.createElement('meta');
    robots.setAttribute('name', 'robots');
    robots.setAttribute('content', seoData.noIndex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
    if (!document.querySelector('meta[name="robots"]')) {
      document.head.appendChild(robots);
    }

    // Add geo tags for South Africa targeting
    const geoRegion = document.querySelector('meta[name="geo.region"]') || document.createElement('meta');
    geoRegion.setAttribute('name', 'geo.region');
    geoRegion.setAttribute('content', 'ZA-LP');
    if (!document.querySelector('meta[name="geo.region"]')) {
      document.head.appendChild(geoRegion);
    }

    const geoCountry = document.querySelector('meta[name="geo.country"]') || document.createElement('meta');
    geoCountry.setAttribute('name', 'geo.country');
    geoCountry.setAttribute('content', 'ZA');
    if (!document.querySelector('meta[name="geo.country"]')) {
      document.head.appendChild(geoCountry);
    }

    const geoPlacename = document.querySelector('meta[name="geo.placename"]') || document.createElement('meta');
    geoPlacename.setAttribute('name', 'geo.placename');
    geoPlacename.setAttribute('content', 'Modimolle-Mookgophong, Limpopo, South Africa');
    if (!document.querySelector('meta[name="geo.placename"]')) {
      document.head.appendChild(geoPlacename);
    }

    // Add hreflang tags for regional targeting
    if (seoData.hreflang) {
      // Remove existing hreflang tags
      document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => el.remove());
      
      Object.entries(seoData.hreflang).forEach(([lang, url]) => {
        const hreflangLink = document.createElement('link');
        hreflangLink.rel = 'alternate';
        hreflangLink.hreflang = lang;
        hreflangLink.href = url;
        document.head.appendChild(hreflangLink);
      });
    }

    // Add structured data
    if (seoData.structuredData) {
      // Remove existing structured data
      const existingScript = document.querySelector('script[type="application/ld+json"][data-seo="page"]');
      if (existingScript) {
        existingScript.remove();
      }

      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo', 'page');
      script.textContent = JSON.stringify(seoData.structuredData);
      document.head.appendChild(script);
    }

    // Add breadcrumb structured data
    if (seoData.breadcrumbs && seoData.breadcrumbs.length > 0) {
      const existingBreadcrumbScript = document.querySelector('script[type="application/ld+json"][data-seo="breadcrumbs"]');
      if (existingBreadcrumbScript) {
        existingBreadcrumbScript.remove();
      }

      const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": seoData.breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": crumb.name,
          "item": `https://mokharecreatives.com${crumb.url}`
        }))
      };

      const breadcrumbScript = document.createElement('script');
      breadcrumbScript.type = 'application/ld+json';
      breadcrumbScript.setAttribute('data-seo', 'breadcrumbs');
      breadcrumbScript.textContent = JSON.stringify(breadcrumbSchema);
      document.head.appendChild(breadcrumbScript);
    }

    // Add additional performance and SEO meta tags
    const viewport = document.querySelector('meta[name="viewport"]') || document.createElement('meta');
    viewport.setAttribute('name', 'viewport');
    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, viewport-fit=cover');
    if (!document.querySelector('meta[name="viewport"]')) {
      document.head.appendChild(viewport);
    }

    // Add DNS prefetch for performance
    const dnsPrefetch = ['//fonts.googleapis.com', '//fonts.gstatic.com', '//www.google-analytics.com', '//api.whatsapp.com'];
    dnsPrefetch.forEach(domain => {
      if (!document.querySelector(`link[rel="dns-prefetch"][href="${domain}"]`)) {
        const link = document.createElement('link');
        link.rel = 'dns-prefetch';
        link.href = domain;
        document.head.appendChild(link);
      }
    });

    // Add preconnect for critical resources
    const preconnect = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];
    preconnect.forEach(domain => {
      if (!document.querySelector(`link[rel="preconnect"][href="${domain}"]`)) {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = domain;
        if (domain.includes('gstatic')) {
          link.crossOrigin = 'anonymous';
        }
        document.head.appendChild(link);
      }
    });

  }, [seoData]);
};

// Predefined SEO data for Mokhare Creatives pages
export const SEO_TEMPLATES = {
  homepage: {
    title: 'Mokhare Creatives | Lodge Websites & Marketing in Limpopo',
    description: 'Modern websites and growth marketing for lodges & guesthouses in Limpopo. From R5,000. SEO, photography, and WhatsApp booking systems.',
    keywords: 'lodge website design South Africa, guesthouse marketing Limpopo, hospitality SEO, WhatsApp booking system for lodges, GuestHero bookings, Mokopane web design',
    canonical: 'https://mokharecreatives.com',
    ogImage: 'https://mokharecreatives.com/og-home.jpg',
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://mokharecreatives.com/#organization",
          "name": "Mokhare Creatives",
          "alternateName": ["Mokhare Creative Agency", "Mokhare Web Design"],
          "url": "https://mokharecreatives.com",
          "sameAs": [
            "https://facebook.com/mokharecreatives",
            "https://instagram.com/mokharecreatives",
            "https://linkedin.com/company/mokharecreatives"
          ],
          "logo": {
            "@type": "ImageObject",
            "url": "https://mokharecreatives.com/logo.png",
            "width": 512,
            "height": 512
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+27-71-604-5958",
            "email": "hello@mokharecreatives.com",
            "contactType": "customer service",
            "areaServed": ["ZA-LP", "ZA-GP", "ZA-NW", "ZA-MP"],
            "availableLanguage": ["English", "Afrikaans"],
            "hoursAvailable": "Mo-Fr 08:00-17:00"
          },
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Modimolle-Mookgophong",
            "addressRegion": "Limpopo",
            "addressCountry": "ZA",
            "postalCode": "0560"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": -24.7761,
            "longitude": 29.4263
          },
          "areaServed": [
            {
              "@type": "City",
              "name": "Modimolle-Mookgophong"
            },
            {
              "@type": "City", 
              "name": "Mokopane"
            },
            {
              "@type": "State",
              "name": "Limpopo"
            }
          ],
          "foundingDate": "2018",
          "knowsAbout": [
            "Lodge Website Design",
            "Guesthouse Marketing", 
            "SEO for Lodges",
            "GuestHero WhatsApp Booking Bots",
            "Hospitality Photography",
            "Tourism Marketing"
          ],
          "priceRange": "R5000-R50000"
        },
        {
          "@type": "WebSite",
          "@id": "https://mokharecreatives.com/#website",
          "url": "https://mokharecreatives.com",
          "name": "Mokhare Creatives",
          "publisher": {
            "@id": "https://mokharecreatives.com/#organization"
          },
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://mokharecreatives.com/search?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        },
        {
          "@type": "LocalBusiness",
          "@id": "https://mokharecreatives.com/#localbusiness",
          "name": "Mokhare Creatives",
          "image": "https://mokharecreatives.com/logo.png",
          "telephone": "+27-71-604-5958",
          "email": "hello@mokharecreatives.com",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Modimolle-Mookgophong",
            "addressRegion": "Limpopo",
            "addressCountry": "ZA"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": -24.7761,
            "longitude": 29.4263
          },
          "url": "https://mokharecreatives.com",
          "sameAs": [
            "https://facebook.com/mokharecreatives",
            "https://instagram.com/mokharecreatives",
            "https://linkedin.com/company/mokharecreatives"
          ],
          "priceRange": "R5000-R50000",
          "openingHours": "Mo-Fr 08:00-17:00",
          "areaServed": ["Limpopo", "Mokopane", "Modimolle", "Mookgophong"],
          "serviceArea": {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": -24.7761,
              "longitude": 29.4263
            },
            "geoRadius": "500000"
          },
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Hospitality Web Design & Marketing Services",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Lodge Website Design",
                  "description": "Professional website design for lodges and safari properties",
                  "provider": {
                    "@id": "https://mokharecreatives.com/#organization"
                  }
                }
              },
              {
                "@type": "Offer", 
                "itemOffered": {
                  "@type": "Service",
                  "name": "Guesthouse Marketing",
                  "description": "Complete digital marketing solutions for guesthouses and B&Bs",
                  "provider": {
                    "@id": "https://mokharecreatives.com/#organization"
                  }
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service", 
                  "name": "GuestHero WhatsApp Booking Bots",
                  "description": "Automated WhatsApp booking systems for hospitality businesses",
                  "provider": {
                    "@id": "https://mokharecreatives.com/#organization"  
                  }
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "SEO for Lodges", 
                  "description": "Search engine optimization specifically for hospitality businesses",
                  "provider": {
                    "@id": "https://mokharecreatives.com/#organization"
                  }
                }
              }
            ]
          }
        }
      ]
    },
    hreflang: {
      'en-za': 'https://mokharecreatives.com',
      'en': 'https://mokharecreatives.com',
      'x-default': 'https://mokharecreatives.com'
    }
  },

  services: {
    title: 'Hospitality Web Design & Marketing Services | Mokhare Creatives',
    description: 'Complete web design & marketing for lodges, guesthouses & B&Bs in Limpopo. Website design, SEO, photography, WhatsApp booking systems from R5,000.',
    keywords: 'hospitality web design services, lodge marketing Limpopo, guesthouse SEO, WhatsApp booking systems, hospitality photography Mokopane',
    canonical: 'https://mokharecreatives.com/services',
    ogImage: 'https://mokharecreatives.com/og-services.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' }
    ]
  },

  hospitalityWebsiteDesign: {
    title: 'Lodge Website Design South Africa | Mokhare Creatives Limpopo',
    description: 'Professional lodge & guesthouse website design from R5,000. Mobile-responsive, booking-optimized sites with SEO. Based in Mokopane, Limpopo.',
    keywords: 'lodge website design South Africa, guesthouse website development, hospitality web design Limpopo, safari lodge websites, B&B website design',
    canonical: 'https://mokharecreatives.com/hospitality-website-design',
    ogImage: 'https://mokharecreatives.com/og-website-design.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Website Design', url: '/hospitality-website-design' }
    ]
  },

  guesthouseMarketing: {
    title: 'Guesthouse Marketing Limpopo | Digital Marketing for B&Bs',
    description: 'Complete guesthouse marketing solutions in Limpopo. SEO, social media, Google Ads & WhatsApp booking systems. Increase direct bookings today.',
    keywords: 'guesthouse marketing Limpopo, B&B marketing South Africa, hospitality digital marketing, lodge marketing Mokopane, tourism marketing',
    canonical: 'https://mokharecreatives.com/guesthouse-marketing',
    ogImage: 'https://mokharecreatives.com/og-guesthouse-marketing.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Guesthouse Marketing', url: '/guesthouse-marketing' }
    ]
  },

  seoForLodges: {
    title: 'SEO for Lodges & Guesthouses South Africa | Mokhare Creatives',
    description: 'Specialized SEO services for lodges, guesthouses & safari properties. Rank higher on Google, increase direct bookings. Limpopo-based experts.',
    keywords: 'SEO for lodges, guesthouse SEO South Africa, hospitality SEO Limpopo, lodge search optimization, safari lodge SEO, tourism SEO',
    canonical: 'https://mokharecreatives.com/seo-for-lodges',
    ogImage: 'https://mokharecreatives.com/og-seo-lodges.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'SEO for Lodges', url: '/seo-for-lodges' }
    ]
  },

  whatsappBookingSystems: {
    title: 'WhatsApp Booking System for Lodges | GuestHero Bots Limpopo',
    description: 'Automated WhatsApp booking systems for lodges & guesthouses. GuestHero integration, 24/7 availability, instant confirmations. Setup from R3,000.',
    keywords: 'WhatsApp booking system for lodges, GuestHero bookings, automated booking bot, lodge reservation system, WhatsApp hospitality automation',
    canonical: 'https://mokharecreatives.com/whatsapp-booking-systems',
    ogImage: 'https://mokharecreatives.com/og-whatsapp-booking.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'WhatsApp Booking Systems', url: '/whatsapp-booking-systems' }
    ]
  },

  portfolio: {
    title: 'Hospitality Web Design Portfolio | Mokhare Creatives Case Studies',
    description: 'View our lodge & guesthouse web design portfolio. Case studies of successful hospitality websites & marketing campaigns in Limpopo & South Africa.',
    keywords: 'hospitality web design portfolio, lodge website examples, guesthouse marketing case studies, Limpopo web design work, safari lodge websites',
    canonical: 'https://mokharecreatives.com/portfolio',
    ogImage: 'https://mokharecreatives.com/og-portfolio.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Portfolio', url: '/portfolio' }
    ]
  },

  about: {
    title: 'About Mokhare Creatives | Web Design & Marketing Agency Limpopo',
    description: 'Meet the Mokhare Creatives team. Specialists in lodge & guesthouse web design and marketing based in Mokopane, Limpopo. Serving South Africa since 2018.',
    keywords: 'Mokhare Creatives team, hospitality web design agency Limpopo, lodge marketing experts Mokopane, guesthouse marketing specialists',
    canonical: 'https://mokharecreatives.com/about',
    ogImage: 'https://mokharecreatives.com/og-about.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'About', url: '/about' }
    ]
  },

  blog: {
    title: 'Hospitality Marketing Blog | Lodge & Guesthouse Tips | Mokhare Creatives',
    description: 'Expert hospitality marketing tips for lodges & guesthouses in South Africa. Website design, SEO, booking optimization & marketing strategies.',
    keywords: 'hospitality marketing blog, lodge marketing tips, guesthouse SEO tips, hospitality web design blog, tourism marketing South Africa',
    canonical: 'https://mokharecreatives.com/blog',
    ogImage: 'https://mokharecreatives.com/og-blog.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blog' }
    ]
  },

  contact: {
    title: 'Contact Mokhare Creatives | Get a Proposal | Mokopane Limpopo',
    description: 'Get a free proposal for your lodge or guesthouse website & marketing. Call 071 604 5958 or WhatsApp us. Based in Mokopane, Limpopo.',
    keywords: 'contact Mokhare Creatives, lodge web design quote, guesthouse marketing proposal, Mokopane web design, Limpopo digital agency contact',
    canonical: 'https://mokharecreatives.com/contact',
    ogImage: 'https://mokharecreatives.com/og-contact.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Contact', url: '/contact' }
    ]
  },

  // Legacy template names for existing pages
  websitesSEO: {
    title: 'Lodge Website Design & SEO South Africa | Mokhare Creatives',
    description: 'Professional lodge & guesthouse website design with SEO from R5,000. Mobile-responsive, booking-optimized sites that rank on Google. Limpopo-based.',
    keywords: 'lodge website design South Africa, guesthouse website SEO, hospitality web design Limpopo, safari lodge websites, B&B website design with SEO',
    canonical: 'https://mokharecreatives.com/websites-seo',
    ogImage: 'https://mokharecreatives.com/og-website-seo.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Website Design & SEO', url: '/websites-seo' }
    ]
  },

  photography: {
    title: 'Hospitality Photography Limpopo | Lodge & Guesthouse Photography',
    description: 'Professional hospitality photography for lodges & guesthouses in Limpopo. Drone photography, interior shots & virtual tours. Showcase your property beautifully.',
    keywords: 'hospitality photography Limpopo, lodge photography South Africa, guesthouse photography, drone photography tourism, safari lodge photography, B&B photography',
    canonical: 'https://mokharecreatives.com/photography',
    ogImage: 'https://mokharecreatives.com/og-photography.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Photography', url: '/photography' }
    ]
  },

  work: {
    title: 'Hospitality Web Design Portfolio | Mokhare Creatives Case Studies',
    description: 'View our lodge & guesthouse web design portfolio. Case studies of successful hospitality websites & marketing campaigns in Limpopo & South Africa.',
    keywords: 'hospitality web design portfolio, lodge website examples, guesthouse marketing case studies, Limpopo web design work, safari lodge websites',
    canonical: 'https://mokharecreatives.com/work',
    ogImage: 'https://mokharecreatives.com/og-work.jpg',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Our Work', url: '/work' }
    ]
  }
};