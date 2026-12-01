import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  MapPin, 
  Phone, 
  Mail, 
  Clock 
} from 'lucide-react';

export function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    alert('Thank you for subscribing to our safari newsletter!');
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-white text-primary rounded-lg p-2">
                <span className="font-bold text-xl">ET</span>
              </div>
              <div>
                <h2 className="text-xl font-bold">Eri Tour</h2>
                <p className="text-sm text-primary-foreground/80">East African Safaris</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              Your trusted East African safari experts based in Kampala, Uganda. 
              Specializing in gorilla trekking, wildlife safaris, and cultural experiences across Uganda, Rwanda, Kenya, and Tanzania.
            </p>
            <div className="flex space-x-4">
              <Button size="sm" variant="secondary" className="p-2">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="secondary" className="p-2">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="secondary" className="p-2">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="secondary" className="p-2">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Safari Experiences</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/packages" 
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Gorilla Trekking
                </Link>
              </li>
              <li>
                <Link 
                  to="/packages" 
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Wildlife Safaris
                </Link>
              </li>
              <li>
                <Link 
                  to="/destinations" 
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  East African Parks
                </Link>
              </li>
              <li>
                <Link 
                  to="/packages" 
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Cultural Tours
                </Link>
              </li>
              <li>
                <Link 
                  to="/visa-info" 
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Visa Information
                </Link>
              </li>
              <li>
                <Link 
                  to="/blog" 
                  className="text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Safari Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 text-primary-foreground/80" />
                <div>
                  <p className="text-primary-foreground/80">
                    Plot 123, Kampala Road<br />
                    Central Division, Kampala<br />
                    Uganda, East Africa
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-foreground/80" />
                <div>
                  <p className="text-primary-foreground/80">+256 700 123 456</p>
                  <p className="text-primary-foreground/60 text-sm">+256 772 987 654</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-foreground/80" />
                <div>
                  <p className="text-primary-foreground/80">safaris@eritour.co.ug</p>
                  <p className="text-primary-foreground/60 text-sm">info@eritour.co.ug</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 mt-0.5 text-primary-foreground/80" />
                <div>
                  <p className="text-primary-foreground/80">
                    Mon - Fri: 8:00 AM - 6:00 PM<br />
                    Sat: 9:00 AM - 4:00 PM<br />
                    Sun: Emergency only<br />
                    <span className="text-xs">EAT (UTC+3)</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold mb-4">Safari Newsletter</h3>
            <p className="text-primary-foreground/80 mb-4">
              Get the latest on gorilla permits, migration updates, and exclusive East African safari offers.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                required
              />
              <Button 
                type="submit" 
                variant="secondary" 
                className="w-full"
              >
                Subscribe
              </Button>
            </form>
            <p className="text-xs text-primary-foreground/60 mt-2">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>

        <Separator className="my-8 bg-white/20" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-primary-foreground/80 text-sm">
            © 2024 Eri Tour East African Safaris. Licensed Uganda Tourism Board. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link 
              to="/privacy" 
              className="text-primary-foreground/80 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </Link>
            <Link 
              to="/terms" 
              className="text-primary-foreground/80 hover:text-white text-sm transition-colors"
            >
              Terms of Service
            </Link>
            <Link 
              to="/about" 
              className="text-primary-foreground/80 hover:text-white text-sm transition-colors"
            >
              About Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}