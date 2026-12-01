import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  MapPin, 
  Star, 
  Clock, 
  Users, 
  ArrowRight,
  Thermometer,
  Calendar,
  Info
} from 'lucide-react';

export function DestinationDetail() {
  const { id } = useParams();

  // Mock destination data
  const destination = {
    id: 1,
    name: "Bali, Indonesia",
    country: "Indonesia",
    description: "Bali is a tropical paradise known for its beautiful beaches, ancient temples, lush rice terraces, and vibrant culture. This Indonesian island offers the perfect blend of relaxation and adventure.",
    images: [
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1570789210967-2cdb4aae52bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    highlights: [
      {
        title: "Ubud Rice Terraces",
        description: "UNESCO World Heritage site with stunning green landscapes"
      },
      {
        title: "Ancient Temples",
        description: "Visit iconic temples like Tanah Lot and Uluwatu"
      },
      {
        title: "Beautiful Beaches",
        description: "Pristine beaches perfect for surfing and relaxation"
      },
      {
        title: "Cultural Experiences",
        description: "Traditional dance performances and local crafts"
      }
    ],
    bestTimeToVisit: {
      season: "April to October",
      weather: "Dry season with sunny skies",
      temperature: "26-30°C (79-86°F)"
    },
    packages: [
      {
        id: 1,
        title: "Bali Adventure Package",
        duration: "7 Days",
        price: 1299,
        originalPrice: 1599,
        rating: 4.8,
        reviews: 124,
        highlights: ["Ubud", "Temples", "Beaches", "Culture"]
      },
      {
        id: 2,
        title: "Bali Luxury Retreat",
        duration: "5 Days",
        price: 2199,
        originalPrice: 2599,
        rating: 4.9,
        reviews: 89,
        highlights: ["Luxury Resorts", "Spa", "Private Tours", "Fine Dining"]
      },
      {
        id: 3,
        title: "Bali Honeymoon Special",
        duration: "6 Days",
        price: 1899,
        originalPrice: 2299,
        rating: 4.7,
        reviews: 156,
        highlights: ["Romance", "Private Villa", "Sunset Dinner", "Couples Spa"]
      }
    ],
    activities: [
      "Temple visits and cultural tours",
      "Rice terrace trekking",
      "Beach activities and water sports",
      "Traditional cooking classes",
      "Spa and wellness treatments",
      "Volcano sunrise trekking",
      "Art and craft workshops",
      "Traditional dance performances"
    ],
    travelTips: [
      "Best to visit during dry season (April-October)",
      "Respect local customs when visiting temples",
      "Bargaining is common in local markets",
      "Use sunscreen and stay hydrated",
      "Try local cuisine like Nasi Goreng and Gado-Gado",
      "Rent a scooter for easy transportation"
    ]
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Hero Section */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="md:col-span-2">
            <ImageWithFallback
              src={destination.images[0]}
              alt={destination.name}
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>
          <div className="space-y-4">
            <ImageWithFallback
              src={destination.images[1]}
              alt={destination.name}
              className="w-full h-44 object-cover rounded-lg"
            />
            <ImageWithFallback
              src={destination.images[2]}
              alt={destination.name}
              className="w-full h-44 object-cover rounded-lg"
            />
          </div>
        </div>

        {/* Destination Info */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">{destination.country}</span>
              </div>
              
              <h1 className="text-3xl font-bold mb-4">{destination.name}</h1>
              <p className="text-lg text-muted-foreground mb-6">{destination.description}</p>

              {/* Highlights */}
              <div className="grid md:grid-cols-2 gap-4">
                {destination.highlights.map((highlight, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <h3 className="font-medium mb-2">{highlight.title}</h3>
                      <p className="text-sm text-muted-foreground">{highlight.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Tabs for detailed information */}
            <Tabs defaultValue="activities" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="activities">Activities</TabsTrigger>
                <TabsTrigger value="packages">Packages</TabsTrigger>
                <TabsTrigger value="tips">Travel Tips</TabsTrigger>
              </TabsList>

              <TabsContent value="activities" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Things to Do</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-3">
                      {destination.activities.map((activity, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span className="text-sm">{activity}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="packages" className="mt-6">
                <div className="space-y-4">
                  {destination.packages.map((pkg) => (
                    <Card key={pkg.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-bold text-lg mb-2">{pkg.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                              <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                {pkg.duration}
                              </div>
                              <div className="flex items-center">
                                <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" />
                                {pkg.rating} ({pkg.reviews})
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {pkg.highlights.map((highlight, idx) => (
                                <Badge key={idx} variant="secondary" className="text-xs">
                                  {highlight}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground line-through">
                              ${pkg.originalPrice.toLocaleString()}
                            </div>
                            <div className="text-2xl font-bold text-primary">
                              ${pkg.price.toLocaleString()}
                            </div>
                          </div>
                        </div>
                        <Button asChild>
                          <Link to={`/packages/${pkg.id}`}>
                            View Package <ArrowRight className="h-4 w-4 ml-1" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="tips" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Travel Tips & Advice</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {destination.travelTips.map((tip, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Best Time to Visit */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Best Time to Visit
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="font-medium">{destination.bestTimeToVisit.season}</div>
                  <div className="text-sm text-muted-foreground">
                    {destination.bestTimeToVisit.weather}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4" />
                  <span className="text-sm">{destination.bestTimeToVisit.temperature}</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Plan Your Trip</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" asChild>
                  <Link to="/booking">Book Now</Link>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/contact">Get Custom Quote</Link>
                </Button>
                <Button variant="ghost" className="w-full" asChild>
                  <Link to="/packages">View All Packages</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Popular Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Destination Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">4.8⭐</div>
                  <div className="text-sm text-muted-foreground">Average Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{destination.packages.length}</div>
                  <div className="text-sm text-muted-foreground">Tour Packages</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Happy Travelers</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}