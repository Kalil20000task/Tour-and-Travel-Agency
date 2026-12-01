import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Search, Calendar, User, ArrowRight, Clock } from 'lucide-react';

export function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: "Ultimate Guide to Gorilla Trekking in Uganda: What You Need to Know",
      excerpt: "Everything you need to know about trekking mountain gorillas in Bwindi Impenetrable Forest, from permits to what to pack for this once-in-a-lifetime experience.",
      image: "https://images.unsplash.com/photo-1667504319427-e6afa88ee0b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBnb3JpbGxhJTIwdHJla2tpbmclMjBndWlkZXxlbnwxfHx8fDE3NTU4NDUwMDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      author: "Sarah Nakamya",
      date: "2024-01-15",
      category: "Wildlife Guide",
      readTime: "10 min read",
      featured: true
    },
    {
      id: 2,
      title: "10 Essential Safari Tips for First-Time East Africa Travelers",
      excerpt: "Planning your first East African safari? Here are insider tips from our Kampala-based experts to make your wildlife adventure unforgettable.",
      image: "https://images.unsplash.com/photo-1571950484792-c2cbbee9c88b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXN0JTIwYWZyaWNhJTIwc2FmYXJpJTIwdGlwcyUyMHdpbGRsaWZlfGVufDF8fHx8MTc1NTg0NTAwNHww&ixlib=rb-4.1.0&q=80&w=1080",
      author: "James Okello",
      date: "2024-01-12",
      category: "Safari Tips",
      readTime: "8 min read",
      featured: false
    },
    {
      id: 3,
      title: "The Great Migration: Timing Your Kenya-Tanzania Safari",
      excerpt: "Learn the best times to witness the Great Migration across the Serengeti and Masai Mara, with month-by-month guide to wildlife movements.",
      image: "https://images.unsplash.com/photo-1560440976-a8a309ea5837?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YW56YW5pYSUyMHNlcmVuZ2V0aSUyMHdpbGRlYmVlc3QlMjBtaWdyYXRpb258ZW58MXx8fHwxNzU1ODQ0ODUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      author: "Mary Wanjiku",
      date: "2024-01-10",
      category: "Wildlife Guide",
      readTime: "12 min read",
      featured: true
    },
    {
      id: 4,
      title: "Uganda's Cultural Heritage: Beyond the Wildlife",
      excerpt: "Discover Uganda's rich cultural diversity, traditional customs, and vibrant communities that make the Pearl of Africa truly special.",
      image: "https://images.unsplash.com/photo-1515921560173-3633830cb11a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBjdWx0dXJlJTIwdHJhZGl0aW9uYWwlMjBkYW5jZXxlbnwxfHx8fDE3NTU4NDUwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      author: "Peter Musoke",
      date: "2024-01-08",
      category: "Culture",
      readTime: "9 min read",
      featured: false
    },
    {
      id: 5,
      title: "Chimpanzee Tracking in Kibale Forest: Complete Guide",
      excerpt: "Everything you need to know about tracking our closest relatives in Uganda's Kibale National Park, the primate capital of the world.",
      image: "https://images.unsplash.com/photo-1637772833269-e196693f73a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWJhbGUlMjBjaGltcGFuemVlJTIwdHJhY2tpbmd8ZW58MXx8ZnwxNzU1ODQ0ODU5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      author: "Grace Nakato", 
      date: "2024-01-05",
      category: "Wildlife Guide",
      readTime: "7 min read",
      featured: false
    },
    {
      id: 6,
      title: "Sustainable Safari Tourism in East Africa",
      excerpt: "How responsible tourism is protecting wildlife and supporting local communities across Uganda, Kenya, Tanzania, and Rwanda.",
      image: "https://images.unsplash.com/photo-1730432997123-76a755eb8941?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBxdWVlbiUyMGVsaXphYmV0aCUyMHBhcmslMjBlbGVwaGFudHN8ZW58MXx8fHwxNzU1ODQ0ODU2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      author: "Robert Kizza",
      date: "2024-01-03",
      category: "Conservation",
      readTime: "11 min read",
      featured: false
    },
    {
      id: 7,
      title: "Rwanda's Incredible Transformation: A Conservation Success Story",
      excerpt: "How Rwanda became a model for wildlife conservation and eco-tourism in Africa, from recovery to leading sustainable practices.",
      image: "https://images.unsplash.com/photo-1711198609915-9d492fed9a00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyd2FuZGElMjBnb3JpbGxhJTIwdHJla2tpbmclMjBtb3VudGFpbnN8ZW58MXx8fHwxNzU1ODQ0Nzk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      author: "Agnes Mukamana",
      date: "2024-01-01",
      category: "Conservation",
      readTime: "8 min read",
      featured: false
    },
    {
      id: 8,
      title: "Murchison Falls: Uganda's Most Spectacular Waterfall",
      excerpt: "Discover the power and beauty of Murchison Falls, where the Nile River forces through a narrow gorge creating one of Africa's most dramatic waterfalls.",
      image: "https://images.unsplash.com/photo-1588539689321-4b4f1391058f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBtdXJjaGlzb24lMjBmYWxscyUyMHNhZmFyaXxlbnwxfHx8fDE3NTU4NDQ4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      author: "David Ocen",
      date: "2023-12-28",
      category: "Destination Guide",
      readTime: "6 min read",
      featured: false
    }
  ];

  const categories = ["all", "Wildlife Guide", "Safari Tips", "Culture", "Conservation", "Destination Guide"];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || post.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">East African Safari Insights</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Expert insights, travel guides, and conservation stories from our team of East African 
            safari specialists based in Kampala, Uganda.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="md:w-64">
              <SelectValue placeholder="All Categories" />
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

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-yellow-500 text-black">
                      Featured
                    </Badge>
                  </div>
                  
                  <CardHeader>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Badge variant="secondary">{post.category}</Badge>
                      <span>•</span>
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                    <CardTitle className="line-clamp-2 hover:text-primary transition-colors">
                      <Link to={`/blog/${post.id}`}>{post.title}</Link>
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                        <span>•</span>
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                      <Button size="sm" variant="ghost" asChild>
                        <Link to={`/blog/${post.id}`}>
                          Read More <ArrowRight className="h-4 w-4 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Regular Posts */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Latest Safari Insights</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-40 object-cover"
                  />
                </div>
                
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Badge variant="secondary" className="text-xs">{post.category}</Badge>
                    <span>•</span>
                    <Clock className="h-3 w-3" />
                    <span>{post.readTime}</span>
                  </div>
                  <CardTitle className="text-lg line-clamp-2 hover:text-primary transition-colors">
                    <Link to={`/blog/${post.id}`}>{post.title}</Link>
                  </CardTitle>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium mb-2">No articles found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or category filter
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Load More */}
        {filteredPosts.length > 0 && (
          <div className="text-center mt-12">
            <Button size="lg" variant="outline">
              Load More Articles
            </Button>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="mt-16 bg-primary text-primary-foreground rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Stay Updated on East African Safaris</h2>
          <p className="mb-6 text-primary-foreground/90">
            Subscribe to receive the latest safari tips, wildlife updates, and exclusive offers 
            from our Kampala-based team of East African experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              placeholder="Enter your email" 
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
            />
            <Button variant="secondary">Subscribe</Button>
          </div>
        </div>
      </div>
    </div>
  );
}