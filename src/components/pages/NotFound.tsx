import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Home, ArrowLeft, Search, Phone } from 'lucide-react';

export function NotFound() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="relative mb-8">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1728398532142-6320e60ebef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBsYW5kc2NhcGUlMjBtb3VudGFpbnMlMjBuYXR1cmV8ZW58MXx8fHwxNzU1ODQ0NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Uganda landscape"
              className="w-full max-w-md mx-auto h-48 object-cover rounded-lg shadow-lg"
            />
          </div>
          
          <div className="text-8xl font-bold text-primary/20 mb-4">404</div>
          <h1 className="text-4xl font-bold mb-4">Safari Route Not Found</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Looks like you've wandered off the beaten path! The page you're looking for 
            doesn't exist, but don't worry - there are plenty of amazing destinations to explore.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="h-5 w-5" />
                Go Home
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Return to our homepage and start exploring East African safaris
              </p>
              <Button asChild className="w-full">
                <Link to="/">
                  Back to Homepage
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Browse Safaris
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Discover our amazing safari packages across East Africa
              </p>
              <Button asChild variant="outline" className="w-full">
                <Link to="/packages">
                  View Safari Packages
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Need help finding what you're looking for? Get in touch!
              </p>
              <Button asChild variant="outline" className="w-full">
                <Link to="/contact">
                  Contact Our Team
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Popular Links */}
        <div className="bg-accent/50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Popular Safari Destinations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link 
              to="/destinations" 
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              Uganda Gorilla Trekking
            </Link>
            <Link 
              to="/packages" 
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              Kenya Masai Mara Safari
            </Link>
            <Link 
              to="/destinations" 
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              Tanzania Serengeti
            </Link>
            <Link 
              to="/packages" 
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              Rwanda Mountain Gorillas
            </Link>
            <Link 
              to="/blog" 
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              Safari Travel Tips
            </Link>
            <Link 
              to="/visa-info" 
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              East Africa Visa Info
            </Link>
            <Link 
              to="/about" 
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              About Eri Tour
            </Link>
            <Link 
              to="/booking" 
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              Book Your Safari
            </Link>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8">
          <Button 
            variant="ghost" 
            onClick={() => window.history.back()}
            className="mx-auto"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}