'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, Users, Calendar } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_DESTINATIONS = {
  sectionTitle: 'Nos Destinations Coup de Cœur',
  sectionSubtitle: 'Explorez des lieux magiques sélectionnés avec soin par nos experts voyage',
  destinations: [
    {
      id: 'santorini',
      name: 'Santorini',
      country: 'Grèce',
      description: 'Îles grecques aux couchers de soleil légendaires et architecture cycladique',
      imageUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop',
      imageAlt: 'Vue panoramique de Santorini avec ses maisons blanches et dômes bleus',
      price: 1299,
      duration: '7 jours',
      rating: 4.9,
      groupSize: '2-12 personnes',
      category: 'Romantique',
    },
    {
      id: 'kyoto',
      name: 'Kyoto',
      country: 'Japon',
      description: 'Temples ancestraux, jardins zen et traditions millénaires du Japon',
      imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop',
      imageAlt: 'Temple traditionnel de Kyoto entouré de cerisiers en fleurs',
      price: 1899,
      duration: '10 jours',
      rating: 4.8,
      groupSize: '4-16 personnes',
      category: 'Culturel',
    },
    {
      id: 'maldives',
      name: 'Maldives',
      country: 'Océan Indien',
      description: 'Paradis tropical aux eaux cristallines et villas sur pilotis',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      imageAlt: 'Villa sur pilotis aux Maldives avec lagon turquoise',
      price: 2499,
      duration: '5 jours',
      rating: 5.0,
      groupSize: '2-8 personnes',
      category: 'Luxe',
    },
  ],
  ctaText: 'Découvrir',
  ctaHref: '/destinations',
} as const;

type DestinationsProps = Partial<typeof DEFAULT_DESTINATIONS>;

export default function Destinations(props: DestinationsProps) {
  const config = { ...DEFAULT_DESTINATIONS, ...props };
  const navigate = useSmartNavigation();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const handleDestinationClick = (destinationId: string) => {
    navigate(`/destinations/${destinationId}`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  return (
    <section id="destinations" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.destinations.map((destination, idx) => (
            <Card
              key={destination.id}
              className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300 cursor-pointer bg-card"
              onMouseEnter={() => setHoveredCard(destination.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => handleDestinationClick(destination.id)}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={destination.imageUrl}
                  alt={destination.imageAlt}
                  width={800}
                  height={600}
                  className={`w-full h-64 object-cover transition-transform duration-500 ${
                    hoveredCard === destination.id ? 'scale-110' : 'scale-100'
                  }`}
                  data-editable-src={`destinations[${idx}].imageUrl`}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    <span data-editable={`destinations[${idx}].category`}>
                      {destination.category}
                    </span>
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg px-3 py-1">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-foreground">
                      <span data-editable={`destinations[${idx}].rating`}>
                        {destination.rating}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <CardContent className="p-6 bg-card text-card-foreground">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      <span data-editable={`destinations[${idx}].country`}>
                        {destination.country}
                      </span>
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    <span data-editable={`destinations[${idx}].name`}>{destination.name}</span>
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <span data-editable={`destinations[${idx}].description`}>
                      {destination.description}
                    </span>
                  </p>
                </div>

                <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span data-editable={`destinations[${idx}].duration`}>
                      {destination.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span data-editable={`destinations[${idx}].groupSize`}>
                      {destination.groupSize}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-primary">
                      <span data-editable={`destinations[${idx}].price`}>
                        {formatPrice(destination.price)}
                      </span>
                    </span>
                    <span className="text-sm text-muted-foreground ml-1">/ pers.</span>
                  </div>
                  <Button
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    data-editable-href="ctaHref"
                    data-href={config.ctaHref}
                  >
                    <span data-editable="ctaText">{config.ctaText}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate(config.ctaHref)}
            className="border-border hover:bg-accent hover:text-accent-foreground"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            Voir toutes les destinations
          </Button>
        </div>
      </div>
    </section>
  );
}
