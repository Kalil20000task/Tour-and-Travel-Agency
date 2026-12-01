import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  Calendar, 
  User, 
  Clock, 
  Share2, 
  BookmarkPlus,
  ArrowLeft,
  Heart,
  MessageCircle,
  ArrowRight
} from 'lucide-react';

export function BlogPost() {
  const { id } = useParams();

  // Mock blog post data
  const post = {
    id: 1,
    title: "Ultimate Guide to Bali: Hidden Gems You Must Visit",
    content: `
      <p>Bali is much more than the crowded beaches of Kuta and the touristy streets of Ubud. This Indonesian paradise is home to countless hidden gems that offer authentic experiences away from the masses. In this comprehensive guide, we'll take you through some of the most spectacular secret spots that will make your Bali adventure truly unforgettable.</p>

      <h2>1. Sekumpul Waterfall: Nature's Masterpiece</h2>
      <p>Hidden in the northern highlands of Bali, Sekumpul Waterfall is often considered the most beautiful waterfall on the island. Unlike the more accessible waterfalls in southern Bali, reaching Sekumpul requires a bit of effort – but the reward is absolutely worth it.</p>
      
      <p>The journey involves a scenic trek through lush jungle paths, rice terraces, and traditional villages. The waterfall itself consists of seven distinct cascades, each with its own character and beauty. The best time to visit is early morning when the light filters through the jungle canopy, creating magical photo opportunities.</p>

      <h2>2. Jatiluwih Rice Terraces: UNESCO Heritage Beauty</h2>
      <p>While everyone heads to the Tegallalang Rice Terraces near Ubud, the savvy traveler knows that Jatiluwih offers a far more authentic and less crowded experience. This UNESCO World Heritage site features some of the most spectacular rice terrace landscapes in all of Indonesia.</p>

      <p>The name Jatiluwih means "truly marvelous" in Balinese, and it lives up to its name. The terraces stretch as far as the eye can see, creating a green carpet that changes with the seasons. Visit during sunrise or sunset for the most dramatic lighting.</p>

      <h2>3. Nusa Penida's Secret Beaches</h2>
      <p>While Nusa Penida has gained popularity in recent years, many of its most beautiful beaches remain relatively undiscovered. Diamond Beach and Atuh Beach on the eastern coast offer pristine white sand and crystal-clear waters without the crowds of Kelingking Beach.</p>

      <p>These beaches require a bit more effort to reach, involving steep hikes and careful navigation, but they reward visitors with some of the most pristine coastal scenery in Southeast Asia.</p>

      <h2>Practical Tips for Hidden Gem Exploration</h2>
      <ul>
        <li>Rent a scooter for maximum flexibility and access to remote locations</li>
        <li>Start early to avoid crowds and enjoy the best lighting for photography</li>
        <li>Bring plenty of water and snacks, as these locations often lack facilities</li>
        <li>Respect local customs and the environment – leave no trace</li>
        <li>Consider hiring a local guide for the most remote locations</li>
      </ul>

      <p>Bali's hidden gems offer a glimpse into the island's authentic beauty and culture. By venturing beyond the well-trodden tourist paths, you'll discover the true magic that makes Bali one of the world's most enchanting destinations.</p>
    `,
    excerpt: "Discover the secret spots in Bali that most tourists never see. From hidden waterfalls to secluded beaches, explore the authentic side of this tropical paradise.",
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    author: "Sarah Johnson",
    date: "2024-01-15",
    category: "Destination Guide",
    readTime: "8 min read",
    tags: ["Bali", "Hidden Gems", "Waterfalls", "Rice Terraces", "Beaches"]
  };

  const relatedPosts = [
    {
      id: 2,
      title: "10 Essential Travel Tips for First-Time International Travelers",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 3,
      title: "Safari Adventures: What to Expect on Your Kenya Wildlife Tour",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 4,
      title: "Cherry Blossom Season in Japan: Complete Planning Guide",
      image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    }
  ];

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/blog">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Link>
        </Button>

        {/* Article Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Badge variant="secondary">{post.category}</Badge>
            <span>•</span>
            <Clock className="h-4 w-4" />
            <span>{post.readTime}</span>
          </div>
          
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">{post.title}</h1>
          
          <div className="flex items-center space-x-6 text-muted-foreground mb-6">
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>{new Date(post.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <BookmarkPlus className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Heart className="h-4 w-4 mr-2" />
              Like
            </Button>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-8">
          <ImageWithFallback
            src={post.image}
            alt={post.title}
            className="w-full h-64 lg:h-96 object-cover rounded-lg"
          />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        {/* Tags */}
        <div className="mb-8">
          <h3 className="font-medium mb-4">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <Badge key={index} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <Separator className="my-12" />

        {/* Author Bio */}
        <Card className="mb-12">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                alt={post.author}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h3 className="font-bold mb-2">{post.author}</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  Sarah is a travel writer and photographer with over 8 years of experience exploring Southeast Asia. 
                  She specializes in finding hidden gems and authentic cultural experiences off the beaten path.
                </p>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">Follow</Button>
                  <Button size="sm" variant="outline">View Profile</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comments Section */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Comments (12)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&q=80"
                  alt="Commenter"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-medium">Mike Chen</span>
                    <span className="text-sm text-muted-foreground">2 days ago</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Amazing article! I visited Sekumpul Waterfall last month and it was absolutely breathtaking. 
                    The trek was challenging but so worth it. Thanks for sharing these hidden gems!
                  </p>
                  <Button size="sm" variant="ghost" className="mt-2 p-0">
                    Reply
                  </Button>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&q=80"
                  alt="Commenter"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-medium">Emma Rodriguez</span>
                    <span className="text-sm text-muted-foreground">3 days ago</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Planning my Bali trip for next month and this guide is perfect! 
                    Definitely adding Jatiluwih to my itinerary. Any tips on the best time of day to visit?
                  </p>
                  <Button size="sm" variant="ghost" className="mt-2 p-0">
                    Reply
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <h4 className="font-medium mb-4">Leave a Comment</h4>
              <div className="space-y-4">
                <textarea 
                  className="w-full p-3 border rounded-md resize-none"
                  rows={4}
                  placeholder="Share your thoughts..."
                />
                <Button>Post Comment</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Related Posts */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost) => (
              <Card key={relatedPost.id} className="hover:shadow-md transition-shadow">
                <div className="aspect-video">
                  <ImageWithFallback
                    src={relatedPost.image}
                    alt={relatedPost.title}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-medium mb-2 line-clamp-2 hover:text-primary transition-colors">
                    <Link to={`/blog/${relatedPost.id}`}>
                      {relatedPost.title}
                    </Link>
                  </h3>
                  <Button size="sm" variant="ghost" className="p-0" asChild>
                    <Link to={`/blog/${relatedPost.id}`}>
                      Read More <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}