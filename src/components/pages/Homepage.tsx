import React, { useEffect, useState } from 'react';
import { api, TourPackage } from '../../lib/api';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { MapPin, Clock, Users, Star, ArrowRight } from 'lucide-react';

export function Homepage() {
  const [packages, setPackages] = useState<TourPackage[]>([]);

  useEffect(() => {
    api.get('/packages').then((res) => setPackages(res.data.data || [])).catch(() => setPackages([]));
  }, []);

  // three best-rated tours from the API, shaped for the cards below
  const money = (n?: number) => (n ? `$${n.toLocaleString()}` : '');
  const popularPackages = [...packages]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 3)
    .map((p) => ({
      id: p.slug,
      title: p.title,
      destination: p.destination,
      duration: p.duration.split('/')[0].trim(),
      price: money(p.price),
      originalPrice: p.originalPrice && p.originalPrice > p.price ? money(p.originalPrice) : '',
      saving: p.originalPrice && p.originalPrice > p.price ? p.originalPrice - p.price : 0,
      rating: p.rating,
      image: p.image,
      description: p.description,
      features: (p.features || []).slice(0, 4),
    }));

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[70vh] lg:h-[80vh] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1728398532142-6320e60ebef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBsYW5kc2NhcGUlMjBtb3VudGFpbnMlMjBuYXR1cmV8ZW58MXx8fHwxNzU1ODQ0NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Uganda Mountain Landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Discover the Pearl of
              <br />
              <span className="text-yellow-400">Africa</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Experience the untamed beauty of Uganda and East Africa. From mountain gorillas 
              to vast savannas, we bring you closer to Africa's most incredible wildlife and landscapes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/packages">Explore Safaris</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary" asChild>
                <Link to="/contact">Plan My Safari</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-3xl font-bold mb-2">1000+</h3>
              <p>Gorilla Permits Arranged</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2">15+</h3>
              <p>East African Destinations</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2">8+</h3>
              <p>Years Uganda Expertise</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2">4.9★</h3>
              <p>Safari Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Safari Packages</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our most sought-after East African safari experiences, expertly crafted 
              by our Kampala-based team with deep local knowledge and connections.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularPackages.map((pkg) => (
              <Card key={pkg.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <ImageWithFallback
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-48 object-cover"
                  />
                  {pkg.saving > 0 && (
                    <Badge className="absolute top-4 left-4 bg-yellow-500 text-black">
                      Save ${pkg.saving.toLocaleString()}
                    </Badge>
                  )}
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg">{pkg.title}</CardTitle>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{pkg.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {pkg.destination}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {pkg.duration}
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-4">{pkg.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {pkg.features.map((feature, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-sm text-muted-foreground line-through">
                        {pkg.originalPrice}
                      </span>
                      <span className="text-2xl font-bold text-primary ml-2">
                        {pkg.price}
                      </span>
                      <span className="text-sm text-muted-foreground">/person</span>
                    </div>
                    <Button size="sm" asChild>
                      <Link to={`/packages/${pkg.id}`}>
                        View Details <ArrowRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link to="/packages">View All Safaris</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Limited Gorilla Permits Available!</h2>
          <p className="text-xl mb-6">
            Secure your mountain gorilla trekking experience now - only 8 permits per group daily
          </p>
          <p className="mb-8 text-white/90">
            Book 3 months in advance. Permits are limited and sell out quickly.
          </p>
          <Button size="lg" className="bg-yellow-500 text-black hover:bg-yellow-400">
            Reserve Gorilla Permits
          </Button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-accent/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Eri Tour Uganda?</h2>
            <p className="text-muted-foreground">
              Your local East African safari experts based in the heart of Kampala
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="font-bold mb-2">Local Expertise</h3>
              <p className="text-muted-foreground text-sm">
                Based in Kampala with deep knowledge of Uganda and East Africa
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="font-bold mb-2">Permit Specialists</h3>
              <p className="text-muted-foreground text-sm">
                Expert handling of gorilla permits and park requirements
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="font-bold mb-2">Sustainable Tourism</h3>
              <p className="text-muted-foreground text-sm">
                Supporting local communities and wildlife conservation
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="font-bold mb-2">Small Group Safaris</h3>
              <p className="text-muted-foreground text-sm">
                Intimate experiences with personalized attention
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}