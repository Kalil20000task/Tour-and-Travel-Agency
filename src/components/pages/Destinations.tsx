import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { MapPin, Search, ArrowRight, Globe, Home } from 'lucide-react';

export function Destinations() {
  const [searchTerm, setSearchTerm] = useState('');

  const destinations = {
    regional: [
      {
        id: 1,
        name: "Uganda - The Pearl of Africa",
        country: "Uganda",
        description: "Home to mountain gorillas, the source of the Nile, and incredible biodiversity across forests, savannas, and lakes.",
        image: "https://images.unsplash.com/photo-1728398532142-6320e60ebef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBsYW5kc2NhcGUlMjBtb3VudGFpbnMlMjBuYXR1cmV8ZW58MXx8fHwxNzU1ODQ0NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080",
        packages: 8,
        startingPrice: 1699,
        highlights: ["Mountain Gorillas", "Murchison Falls", "Big 5 Safari", "Chimpanzees"]
      },
      {
        id: 2,
        name: "Rwanda - Land of a Thousand Hills",
        country: "Rwanda",
        description: "Known for mountain gorillas, stunning landscapes, and remarkable conservation success stories.",
        image: "https://images.unsplash.com/photo-1656160683505-ee2f4ea22a1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyd2FuZGElMjBraWdhbGklMjBjaXR5JTIwaGlsbHN8ZW58MXx8fHwxNzU1ODQ0OTM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        packages: 5,
        startingPrice: 2599,
        highlights: ["Gorilla Trekking", "Volcanoes Park", "Kigali City", "Lake Kivu"]
      },
      {
        id: 3,
        name: "Kenya - Safari Capital",
        country: "Kenya",
        description: "Famous for the Great Migration, Masai culture, and diverse wildlife across iconic national parks.",
        image: "https://images.unsplash.com/photo-1709244455605-e7c81de8b13a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW55YSUyMG5haXJvYmklMjBuYXRpb25hbCUyMHBhcmt8ZW58MXx8fHwxNzU1ODQ0OTM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
        packages: 6,
        startingPrice: 2299,
        highlights: ["Great Migration", "Big 5", "Masai Culture", "Coastal Beaches"]
      },
      {
        id: 4,
        name: "Tanzania - Endless Plains",
        country: "Tanzania",
        description: "Home to Serengeti, Ngorongoro Crater, Kilimanjaro, and the Great Migration spectacle.",
        image: "https://images.unsplash.com/photo-1624805539790-5baa0b8c66a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YW56YW5pYSUyMGFydXNoYSUyMG1vdW50JTIwbWVydXxlbnwxfHx8fDE3NTU4NDQ5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        packages: 7,
        startingPrice: 2899,
        highlights: ["Serengeti", "Ngorongoro Crater", "Mount Kilimanjaro", "Zanzibar"]
      }
    ],
    domestic: [
      {
        id: 5,
        name: "Kampala City",
        country: "Uganda",
        description: "Uganda's vibrant capital built on seven hills, offering cultural experiences and urban adventures.",
        image: "https://images.unsplash.com/photo-1595790527813-6a76c994a1dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBrYW1wYWxhJTIwY2l0eXxlbnwxfHx8fDE3NTU4NDQ5MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        packages: 3,
        startingPrice: 299,
        highlights: ["Cultural Sites", "Markets", "Nightlife", "Historical Tours"]
      },
      {
        id: 6,
        name: "Bwindi Impenetrable Forest",
        country: "Uganda",
        description: "Ancient rainforest home to nearly half of the world's remaining mountain gorillas.",
        image: "https://images.unsplash.com/photo-1658012756033-f7e3313341c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjB3aWxkbGlmZSUyMGdvcmlsbGElMjBzYWZhcml8ZW58MXx8fHwxNzU1ODQ0Nzg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        packages: 4,
        startingPrice: 2299,
        highlights: ["Mountain Gorillas", "Forest Walks", "Bird Watching", "Local Communities"]
      },
      {
        id: 7,
        name: "Murchison Falls National Park",
        country: "Uganda",
        description: "Uganda's largest national park featuring the powerful Murchison Falls and abundant wildlife.",
        image: "https://images.unsplash.com/photo-1588539689321-4b4f1391058f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBtdXJjaGlzb24lMjBmYWxscyUyMHNhZmFyaXxlbnwxfHx8fDE3NTU4NDQ4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
        packages: 5,
        startingPrice: 1599,
        highlights: ["Murchison Falls", "Big 4 Wildlife", "Nile River Safari", "Shoebill Stork"]
      },
      {
        id: 8,
        name: "Queen Elizabeth National Park",
        country: "Uganda",
        description: "Famous for tree-climbing lions, diverse ecosystems, and the Kazinga Channel boat safari.",
        image: "https://images.unsplash.com/photo-1730432997123-76a755eb8941?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBxdWVlbiUyMGVsaXphYmV0aCUyMHBhcmslMjBlbGVwaGFudHN8ZW58MXx8fHwxNzU1ODQ0ODU2fDA&ixlib=rb-4.1.0&q=80&w=1080",
        packages: 4,
        startingPrice: 1399,
        highlights: ["Tree-Climbing Lions", "Kazinga Channel", "Elephant Herds", "Crater Lakes"]
      },
      {
        id: 9,
        name: "Kibale National Park",
        country: "Uganda",
        description: "The primate capital of the world with the highest density of chimpanzees and 13 primate species.",
        image: "https://images.unsplash.com/photo-1637772833269-e196693f73a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWJhbGUlMjBjaGltcGFuemVlJTIwdHJhY2tpbmd8ZW58MXx8ZnwxNzU1ODQ0ODU5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        packages: 3,
        startingPrice: 1199,
        highlights: ["Chimpanzee Tracking", "13 Primate Species", "Forest Walks", "Bird Watching"]
      },
      {
        id: 10,
        name: "Lake Bunyonyi",
        country: "Uganda",
        description: "One of Uganda's most beautiful lakes surrounded by terraced hills and small islands.",
        image: "https://images.unsplash.com/photo-1559038241-a7851fa59467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBsYWtlJTIwYnVueW9ueWklMjBzY2VuaWN8ZW58MXx8fHwxNzU1ODQ0ODYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        packages: 2,
        startingPrice: 699,
        highlights: ["Scenic Lake", "Island Hopping", "Canoeing", "Cultural Experiences"]
      }
    ]
  };

  const filterDestinations = (destinationList: any[]) => {
    return destinationList.filter(dest => 
      dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const DestinationCard = ({ destination }: { destination: any }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
      <div className="relative">
        <ImageWithFallback
          src={destination.image}
          alt={destination.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
        <Badge className="absolute top-4 left-4 bg-white/90 text-black">
          {destination.packages} Packages
        </Badge>
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="font-bold text-lg">{destination.name}</h3>
          <p className="text-sm opacity-90">{destination.country}</p>
        </div>
      </div>
      
      <CardContent className="p-6">
        <p className="text-muted-foreground mb-4 text-sm">{destination.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {destination.highlights.map((highlight: string, idx: number) => (
            <Badge key={idx} variant="secondary" className="text-xs">
              {highlight}
            </Badge>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <div>
            <span className="text-sm text-muted-foreground">Starting from</span>
            <div className="text-xl font-bold text-primary">
              ${destination.startingPrice.toLocaleString()}
            </div>
          </div>
          <Button size="sm" asChild>
            <Link to={`/destinations/${destination.id}`}>
              Explore <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">East African Destinations</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore the diverse landscapes and wildlife of East Africa. From Uganda's mountain gorillas 
            to Tanzania's endless plains, discover unforgettable destinations with local expertise.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Destination Tabs */}
        <Tabs defaultValue="regional" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="regional" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Regional East Africa
            </TabsTrigger>
            <TabsTrigger value="domestic" className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              Uganda Destinations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="regional">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">East African Countries</h2>
              <p className="text-muted-foreground">
                Discover the diverse countries of East Africa, each offering unique wildlife experiences and cultural encounters.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filterDestinations(destinations.regional).map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="domestic">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Uganda Destinations</h2>
              <p className="text-muted-foreground">
                Explore the Pearl of Africa's incredible national parks, cultural sites, and natural wonders.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filterDestinations(destinations.domestic).map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* No Results */}
        {searchTerm && 
         filterDestinations([...destinations.regional, ...destinations.domestic]).length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium mb-2">No destinations found</h3>
            <p className="text-muted-foreground mb-4">
              Try searching with different keywords
            </p>
            <Button variant="outline" onClick={() => setSearchTerm('')}>
              Clear Search
            </Button>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center bg-primary text-primary-foreground rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Planning a Custom East African Safari?</h2>
          <p className="mb-6 text-primary-foreground/90">
            Our Kampala-based team specializes in creating personalized safari experiences 
            across Uganda, Rwanda, Kenya, and Tanzania. Let us design your perfect adventure.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/contact">Plan Custom Safari</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}