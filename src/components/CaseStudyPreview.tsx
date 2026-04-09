import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Users, Calendar } from 'lucide-react';

const CaseStudyPreview = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald/10 text-emerald text-sm font-medium mb-6">
              <TrendingUp className="w-4 h-4 mr-2" />
              Featured Success Story
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-ink mb-6">
              How Fumani Game Lodge increased direct bookings by 
              <span className="text-emerald"> 52% in 90 days</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              When Fumani Game Lodge came to us, they were struggling with low online visibility 
              and were losing potential guests to OTA fees. Our comprehensive digital strategy 
              transformed their online presence and booking flow.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald mb-2">52%</div>
                <div className="text-sm text-muted-foreground">Direct Bookings Increase</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald mb-2">3.2x</div>
                <div className="text-sm text-muted-foreground">Website Traffic Growth</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald mb-2">180%</div>
                <div className="text-sm text-muted-foreground">Social Media Reach</div>
              </div>
            </div>

            <Button size="lg" className="btn-hero">
              Read Full Case Study
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          <div className="relative">
            <div className="card-elegant p-8 bg-white">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-emerald rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">F</span>
                </div>
                <div className="ml-4">
                  <h3 className="font-semibold text-ink">Fumani Game Lodge</h3>
                  <p className="text-sm text-muted-foreground">Luxury Safari Lodge • Waterberg</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-border/30">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 text-emerald mr-3" />
                    <span className="text-sm font-medium">Project Timeline</span>
                  </div>
                  <span className="text-sm text-muted-foreground">3 months</span>
                </div>
                
                <div className="flex items-center justify-between py-3 border-b border-border/30">
                  <div className="flex items-center">
                    <Users className="w-5 h-5 text-emerald mr-3" />
                    <span className="text-sm font-medium">Target Market</span>
                  </div>
                  <span className="text-sm text-muted-foreground">Luxury Travelers</span>
                </div>
                
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center">
                    <TrendingUp className="w-5 h-5 text-emerald mr-3" />
                    <span className="text-sm font-medium">Revenue Impact</span>
                  </div>
                  <span className="text-sm font-semibold text-emerald">+R2.4M annually</span>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
                <p className="text-sm text-emerald-dark italic">
                  "Mokhare Creatives transformed our digital presence completely. We're now booking 
                  guests directly instead of paying hefty OTA commissions."
                </p>
                <div className="mt-2 text-xs text-emerald font-medium">
                  — Sarah Mitchell, General Manager
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyPreview;