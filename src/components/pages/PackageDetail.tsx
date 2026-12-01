import React, { useEffect, useState } from 'react';
import { api, TourPackage } from '../../lib/api';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  MapPin, 
  Clock, 
  Users, 
  Star, 
  Calendar,
  CheckCircle,
  X,
  Phone,
  Mail
} from 'lucide-react';

export function PackageDetail() {
  const { id } = useParams();

  const [packageData, setPackageData] = useState<TourPackage | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'missing'>('loading');

  useEffect(() => {
    setState('loading');
    api.get(`/packages/${id}`)
      .then((res) => { setPackageData(res.data.data); setState('ready'); })
      .catch(() => setState('missing'));
  }, [id]);

  if (state === 'loading') {
    return <div className="py-24 text-center text-muted-foreground">Loading package…</div>;
  }
  if (state === 'missing' || !packageData) {
    return (
      <div className="py-24 text-center space-y-4">
        <h1 className="text-2xl font-semibold">Package not found</h1>
        <p className="text-muted-foreground">This tour may no longer be available.</p>
        <Button asChild><Link to="/packages">See all tour packages</Link></Button>
      </div>
    );
  }

  const images = (packageData.images && packageData.images.length ? packageData.images : [packageData.image]).filter(Boolean) as string[];
  const highlights = packageData.highlights || [];
  const itinerary = packageData.itinerary || [];
  const inclusions = packageData.inclusions || [];
  const exclusions = packageData.exclusions || [];

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Image Gallery: one large photo, or a 1 + 2 grid when there are 3+ photos */}
        {images.length >= 3 ? (
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="md:col-span-2">
              <ImageWithFallback src={images[0]} alt={packageData.title} className="w-full h-96 object-cover rounded-lg" />
            </div>
            <div className="space-y-4">
              <ImageWithFallback src={images[1]} alt={packageData.title} className="w-full h-44 object-cover rounded-lg" />
              <ImageWithFallback src={images[2]} alt={packageData.title} className="w-full h-44 object-cover rounded-lg" />
            </div>
          </div>
        ) : (
          <div className="mb-8">
            <ImageWithFallback src={images[0]} alt={packageData.title} className="w-full h-96 object-cover rounded-lg" />
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Package Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Badge>{packageData.category}</Badge>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{packageData.rating}</span>
                  <span className="text-muted-foreground">({packageData.reviews} reviews)</span>
                </div>
              </div>
              
              <h1 className="text-3xl font-bold mb-4">{packageData.title}</h1>
              
              <div className="flex items-center space-x-6 text-muted-foreground mb-6">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  {packageData.destination}
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  {packageData.duration}
                </div>
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  All Ages
                </div>
              </div>

              <p className="text-lg mb-6">{packageData.description}</p>

              {/* Highlights */}
              <div>
                <h3 className="text-xl font-bold mb-4">Package Highlights</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Itinerary */}
            <Card>
              <CardHeader>
                <CardTitle>Detailed Itinerary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {itinerary.map((day, index) => (
                    <div key={index} className="flex space-x-4">
                      <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                        {day.day}
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Day {day.day}: {day.title}</h4>
                        <p className="text-muted-foreground text-sm">{day.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Inclusions & Exclusions */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-600">What's Included</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {inclusions.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-red-600">What's Not Included</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {exclusions.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <X className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="space-y-6">
            <Card className="sticky top-6">
              <CardHeader>
                <div className="text-center">
                  {packageData.originalPrice && packageData.originalPrice > packageData.price ? (
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <span className="text-lg text-muted-foreground line-through">
                        ${packageData.originalPrice.toLocaleString()}
                      </span>
                      <Badge className="bg-yellow-500 text-black">
                        Save ${(packageData.originalPrice - packageData.price).toLocaleString()}
                      </Badge>
                    </div>
                  ) : null}
                  <div className="text-3xl font-bold text-primary">
                    ${packageData.price.toLocaleString()}
                  </div>
                  <p className="text-muted-foreground">per person</p>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <Button size="lg" className="w-full" asChild>
                  <Link to={`/booking?package=${packageData.slug}`}>Book Now</Link>
                </Button>
                
                <Button size="lg" variant="outline" className="w-full">
                  <Calendar className="h-4 w-4 mr-2" />
                  Check Availability
                </Button>

                <Separator />

                <div className="space-y-3">
                  <h4 className="font-medium">Need Help?</h4>
                  <div className="space-y-2">
                    <Button variant="ghost" size="sm" className="w-full justify-start">
                      <Phone className="h-4 w-4 mr-2" />
                      Call: +1 (555) 123-4567
                    </Button>
                    <Button variant="ghost" size="sm" className="w-full justify-start">
                      <Mail className="h-4 w-4 mr-2" />
                      Email: info@eritour.com
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="text-center text-sm text-muted-foreground">
                  <p>⭐ Best Price Guarantee</p>
                  <p>📞 24/7 Support</p>
                  <p>🔒 Secure Booking</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}