import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  Camera, 
  Video, 
  Users, 
  MapPin, 
  Calendar,
  Download,
  Share2,
  ZoomIn,
  X
} from 'lucide-react';

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<any>(null);

  const photos = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Bali Rice Terraces",
      location: "Jatiluwih, Bali",
      category: "Destinations",
      date: "2024-01-15"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "African Safari",
      location: "Masai Mara, Kenya",
      category: "Clients",
      date: "2024-01-12"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Eiffel Tower at Sunset",
      location: "Paris, France",
      category: "Destinations",
      date: "2024-01-10"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Tokyo Skyline",
      location: "Tokyo, Japan",
      category: "Destinations",
      date: "2024-01-08"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Maldives Paradise",
      location: "Maldives",
      category: "Destinations",
      date: "2024-01-05"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Happy Traveler",
      location: "Various",
      category: "Clients",
      date: "2024-01-03"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Himalayan Trek",
      location: "Nepal",
      category: "Events",
      date: "2024-01-01"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1542259009477-d625272157b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Hawaiian Beach",
      location: "Hawaii, USA",
      category: "Destinations",
      date: "2023-12-28"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Travel Group",
      location: "Bali, Indonesia",
      category: "Clients",
      date: "2023-12-25"
    }
  ];

  const videos = [
    {
      id: 1,
      thumbnail: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Bali Adventure Highlights",
      duration: "3:45",
      location: "Bali, Indonesia",
      category: "Destinations"
    },
    {
      id: 2,
      thumbnail: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Kenya Safari Experience",
      duration: "5:12",
      location: "Kenya",
      category: "Events"
    },
    {
      id: 3,
      thumbnail: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "European Cities Tour",
      duration: "4:30",
      location: "Europe",
      category: "Destinations"
    }
  ];

  const categories = ["All", "Destinations", "Clients", "Events"];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPhotos = selectedCategory === "All" 
    ? photos 
    : photos.filter(photo => photo.category === selectedCategory);

  const filteredVideos = selectedCategory === "All" 
    ? videos 
    : videos.filter(video => video.category === selectedCategory);

  const PhotoCard = ({ photo }: { photo: any }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
      <div 
        className="relative aspect-square overflow-hidden"
        onClick={() => setSelectedImage(photo)}
      >
        <ImageWithFallback
          src={photo.src}
          alt={photo.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="h-8 w-8 text-white" />
        </div>
        <Badge className="absolute top-2 right-2 bg-black/50 text-white">
          <Camera className="h-3 w-3 mr-1" />
          Photo
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-medium mb-1">{photo.title}</h3>
        <div className="flex items-center text-sm text-muted-foreground mb-2">
          <MapPin className="h-3 w-3 mr-1" />
          {photo.location}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-xs text-muted-foreground">
            <Calendar className="h-3 w-3 mr-1" />
            {new Date(photo.date).toLocaleDateString()}
          </div>
          <Badge variant="secondary" className="text-xs">
            {photo.category}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );

  const VideoCard = ({ video }: { video: any }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
      <div className="relative aspect-video overflow-hidden">
        <ImageWithFallback
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/90 rounded-full p-3 group-hover:scale-110 transition-transform">
            <Video className="h-6 w-6 text-primary" />
          </div>
        </div>
        <Badge className="absolute top-2 right-2 bg-black/50 text-white">
          {video.duration}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-medium mb-1">{video.title}</h3>
        <div className="flex items-center text-sm text-muted-foreground mb-2">
          <MapPin className="h-3 w-3 mr-1" />
          {video.location}
        </div>
        <Badge variant="secondary" className="text-xs">
          {video.category}
        </Badge>
      </CardContent>
    </Card>
  );

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Travel Gallery</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of stunning travel photography and videos from destinations 
            around the world, featuring our clients' adventures and memorable moments.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Gallery Tabs */}
        <Tabs defaultValue="photos" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="photos" className="flex items-center gap-2">
              <Camera className="h-4 w-4" />
              Photos ({filteredPhotos.length})
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              Videos ({filteredVideos.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="photos">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPhotos.map((photo) => (
                <PhotoCard key={photo.id} photo={photo} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="videos">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full">
              <Button
                variant="ghost"
                size="sm"
                className="absolute -top-12 right-0 text-white hover:text-white hover:bg-white/10"
                onClick={() => setSelectedImage(null)}
              >
                <X className="h-6 w-6" />
              </Button>
              
              <ImageWithFallback
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-4 rounded-b-lg">
                <h3 className="font-medium mb-2">{selectedImage.title}</h3>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {selectedImage.location}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(selectedImage.date).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="ghost" className="text-white hover:text-white hover:bg-white/10">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                    <Button size="sm" variant="ghost" className="text-white hover:text-white hover:bg-white/10">
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats Section */}
        <div className="mt-16 bg-accent/50 rounded-lg p-8">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">{photos.length}+</div>
              <div className="text-muted-foreground">Photos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">{videos.length}+</div>
              <div className="text-muted-foreground">Videos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Destinations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">1000+</div>
              <div className="text-muted-foreground">Memories Captured</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}