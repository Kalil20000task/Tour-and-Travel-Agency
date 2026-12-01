import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  Star, 
  Quote, 
  MapPin, 
  Calendar, 
  ChevronLeft, 
  ChevronRight,
  Filter,
  ThumbsUp
} from 'lucide-react';

export function Testimonials() {
  const [filterRating, setFilterRating] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  const testimonials = [
    {
      id: 1,
      name: "Emily Rodriguez",
      location: "Los Angeles, CA",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      date: "2024-01-15",
      package: "Bali Adventure Package",
      category: "Adventure",
      review: "Our Bali trip was absolutely incredible! Sarah and the team at Eri Tour planned everything perfectly. The rice terraces were breathtaking, and the temple visits gave us such insight into Balinese culture. The accommodations were beautiful and the guides were knowledgeable and friendly. This was our first international trip, and Eri Tour made it stress-free and unforgettable. We're already planning our next adventure with them!",
      images: [
        "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
      ],
      verified: true
    },
    {
      id: 2,
      name: "Michael Thompson",
      location: "New York, NY",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      date: "2024-01-10",
      package: "Kenya Safari Adventure",
      category: "Wildlife",
      review: "The Kenya safari exceeded all our expectations! Seeing the Big Five in their natural habitat was a dream come true. Our guide was exceptional - so knowledgeable about the wildlife and ecosystem. The lodge accommodations were luxurious yet authentic. Every detail was perfectly planned. This trip was worth every penny and created memories that will last a lifetime.",
      images: [
        "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
      ],
      verified: true
    },
    {
      id: 3,
      name: "Lisa and James Chen",
      location: "San Francisco, CA",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      date: "2024-01-05",
      package: "Japan Cherry Blossom Tour",
      category: "Cultural",
      review: "Our honeymoon in Japan during cherry blossom season was magical! The timing was perfect - the cherry blossoms were in full bloom. The traditional ryokan experience was authentic and romantic. The bullet train rides were smooth and efficient. Every temple and garden we visited was more beautiful than the last. The cultural experiences, from tea ceremonies to traditional performances, were incredible. Thank you for making our honeymoon so special!",
      images: [
        "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
      ],
      verified: true
    },
    {
      id: 4,
      name: "David Martinez",
      location: "Miami, FL",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      rating: 4,
      date: "2023-12-28",
      package: "European Discovery Tour",
      category: "Cultural",
      review: "What an amazing journey through Europe! Visiting Paris, Rome, and Barcelona in two weeks was ambitious, but the itinerary was well-paced. The local guides in each city were fantastic and showed us hidden gems we never would have found on our own. The hotels were centrally located and comfortable. My only minor complaint was that some days felt a bit rushed, but overall it was an incredible experience. Highly recommend!",
      images: [
        "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
      ],
      verified: true
    },
    {
      id: 5,
      name: "Sarah Johnson",
      location: "Chicago, IL",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      date: "2023-12-20",
      package: "Maldives Luxury Retreat",
      category: "Luxury",
      review: "Pure paradise! The overwater villa was stunning with crystal clear waters right below our deck. The snorkeling was incredible - so many colorful fish and coral reefs. The spa treatments were heavenly and the food was exceptional. The staff at the resort were so attentive and friendly. This was the perfect relaxing getaway after a stressful year at work. I felt completely rejuvenated. Already planning to return!",
      images: [
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
      ],
      verified: true
    },
    {
      id: 6,
      name: "Robert Wilson",
      location: "Denver, CO",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      date: "2023-12-15",
      package: "Himalayan Trekking Adventure",
      category: "Adventure",
      review: "The trek to Everest Base Camp was the challenge of a lifetime! The preparation and guidance from Eri Tour was excellent. Our trekking guide was experienced and safety-conscious. The mountain views were absolutely breathtaking - photos don't do them justice. The tea house accommodations were basic but comfortable. The sense of achievement reaching base camp was incredible. This trip pushed my limits and showed me what I'm capable of. Unforgettable!",
      images: [
        "https://images.unsplash.com/photo-1605540436563-5bca919ae766?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
      ],
      verified: true
    }
  ];

  const categories = ["all", "Adventure", "Cultural", "Wildlife", "Luxury"];
  const ratings = ["all", "5", "4", "3"];

  const filteredTestimonials = testimonials.filter(testimonial => {
    const matchesRating = filterRating === 'all' || testimonial.rating.toString() === filterRating;
    const matchesCategory = filterCategory === 'all' || testimonial.category === filterCategory;
    return matchesRating && matchesCategory;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(filteredTestimonials.length / itemsPerPage);

  const currentTestimonials = filteredTestimonials.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  );

  const nextPage = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">What Our Travelers Say</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Read genuine reviews from our customers who have experienced unforgettable 
            journeys with Eri Tour. Their stories inspire our commitment to excellence.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12 text-center">
          <div className="bg-accent/50 rounded-lg p-6">
            <div className="text-3xl font-bold text-primary mb-2">4.8</div>
            <div className="flex justify-center mb-2">
              {renderStars(5)}
            </div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="bg-accent/50 rounded-lg p-6">
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-muted-foreground">Happy Customers</div>
          </div>
          <div className="bg-accent/50 rounded-lg p-6">
            <div className="text-3xl font-bold text-primary mb-2">98%</div>
            <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
          </div>
          <div className="bg-accent/50 rounded-lg p-6">
            <div className="text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-sm text-muted-foreground">Destinations</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            <span className="text-sm font-medium">Filter by:</span>
          </div>
          <Select value={filterRating} onValueChange={setFilterRating}>
            <SelectTrigger className="md:w-40">
              <SelectValue placeholder="Rating" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Ratings</SelectItem>
              <SelectItem value="5">5 Stars</SelectItem>
              <SelectItem value="4">4+ Stars</SelectItem>
              <SelectItem value="3">3+ Stars</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="md:w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {currentTestimonials.map((testimonial) => (
            <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{getInitials(testimonial.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                  {testimonial.verified && (
                    <Badge variant="secondary" className="text-xs">
                      Verified
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex">
                    {renderStars(testimonial.rating)}
                  </div>
                  <div className="text-sm text-muted-foreground flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date(testimonial.date).toLocaleDateString()}
                  </div>
                </div>

                <Badge variant="outline" className="mb-3">
                  {testimonial.package}
                </Badge>
              </CardHeader>

              <CardContent>
                <div className="relative mb-4">
                  <Quote className="h-8 w-8 text-muted-foreground/20 absolute -top-2 -left-2" />
                  <p className="text-muted-foreground text-sm leading-relaxed pl-6">
                    {testimonial.review}
                  </p>
                </div>

                {testimonial.images && testimonial.images.length > 0 && (
                  <div className="flex gap-2 mb-4">
                    {testimonial.images.map((image, index) => (
                      <ImageWithFallback
                        key={index}
                        src={image}
                        alt={`${testimonial.name}'s trip`}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <Badge className="bg-primary/10 text-primary">
                    {testimonial.category}
                  </Badge>
                  <Button size="sm" variant="ghost">
                    <ThumbsUp className="h-4 w-4 mr-1" />
                    Helpful
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={prevPage}
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            
            <span className="text-sm text-muted-foreground">
              Page {currentIndex + 1} of {totalPages}
            </span>
            
            <Button
              variant="outline"
              size="sm"
              onClick={nextPage}
              disabled={currentIndex === totalPages - 1}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 bg-primary text-primary-foreground rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Create Your Own Story?</h2>
          <p className="mb-6 text-primary-foreground/90">
            Join hundreds of satisfied travelers who have trusted us with their dream vacations. 
            Start planning your unforgettable journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Browse Packages
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Plan Custom Trip
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}