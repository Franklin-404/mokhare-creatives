import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import ImageTile from '@/components/ui/ImageTile';
// Using actual client images
const fumaniImage = '/lovable-uploads/1fff1e2a-6a5c-4fa4-a3c0-506eb13d6650.png';
const sangoImage = '/lovable-uploads/b95b3bad-294a-4bb4-9e76-010bfe175648.png';
const blackRockImage = '/lovable-uploads/dc6e261f-10ed-4178-a5fe-71feee93d63d.png';

const ClientsCarousel = () => {
  const clients = [
    {
      name: 'Fumani Game Lodge',
      image: blackRockImage,
      description: '8-year partnership with sustained growth',
      result: '+15,400 social media followers'
    },
    {
      name: 'Black Rock Resort',
      image: fumaniImage,
      description: 'Complete digital transformation',
      result: '+42% direct bookings'
    },
    {
      name: 'Sango Resort',
      image: sangoImage,
      description: 'Social media platform creation',
      result: '12 strategic partnerships'
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-section-title">Trusted by Leading Hospitality Brands</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            See how we've helped lodges, resorts, and guesthouses across South Africa 
            grow their business through strategic marketing partnerships.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {clients.map((client, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card className="group hover:shadow-xl transition-all duration-500 border-0 bg-white overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <ImageTile
                        src={client.image}
                        alt={`${client.name} - hospitality marketing client`}
                        aspect="4/3"
                        rounded="xl"
                        hoverZoom={true}
                        overlay={false}
                        className="rounded-t-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300 rounded-t-xl" />
                      <div className="absolute inset-0 bg-emerald/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-xl" />
                       <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6 text-white">
                         <h3 className="text-lg sm:text-xl font-bold mb-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">{client.name}</h3>
                         <div className="w-8 sm:w-12 h-1 bg-emerald rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                       </div>
                     </div>
                     <div className="p-4 sm:p-6 bg-gradient-to-br from-white to-gray-50/50">
                       <p className="text-muted-foreground mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">{client.description}</p>
                       <div className="flex items-center justify-between gap-2">
                         <div className="text-emerald font-bold text-sm sm:text-lg leading-tight flex-1">{client.result}</div>
                         <div className="w-7 h-7 sm:w-8 sm:h-8 bg-emerald/10 rounded-full flex items-center justify-center group-hover:bg-emerald group-hover:text-white transition-all duration-300 flex-shrink-0">
                           <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                         </div>
                       </div>
                     </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

export default ClientsCarousel;