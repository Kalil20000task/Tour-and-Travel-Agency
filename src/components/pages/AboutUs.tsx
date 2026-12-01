import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  Users, 
  Award, 
  Globe, 
  Heart, 
  Target, 
  Eye,
  CheckCircle 
} from 'lucide-react';

export function AboutUs() {
  const milestones = [
    {
      year: '2014',
      title: 'Company Founded',
      description: 'Started as a small travel agency with a passion for creating memorable experiences.'
    },
    {
      year: '2016',
      title: 'First International Tours',
      description: 'Expanded to offer international tour packages to Europe and Asia.'
    },
    {
      year: '2018',
      title: '500+ Happy Customers',
      description: 'Reached a major milestone of serving over 500 satisfied travelers.'
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Launched online booking platform and virtual tour consultations.'
    },
    {
      year: '2022',
      title: 'Award Recognition',
      description: 'Received "Best Travel Agency" award from the National Tourism Board.'
    },
    {
      year: '2024',
      title: 'Expansion & Growth',
      description: 'Now serving 50+ destinations with a team of 25+ travel experts.'
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Passion for Travel',
      description: 'We believe travel transforms lives and creates lasting memories.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your satisfaction and safety are our top priorities in everything we do.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in service quality and attention to detail.'
    },
    {
      icon: Globe,
      title: 'Global Expertise',
      description: 'Deep knowledge of destinations worldwide with local partnerships.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">About Eri Tour</h1>
          <p className="text-xl max-w-3xl mx-auto">
            For over a decade, we've been crafting extraordinary travel experiences 
            that go beyond the ordinary. Our passion is turning your travel dreams into reality.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Mission */}
            <Card className="text-center">
              <CardHeader>
                <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8" />
                </div>
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To provide exceptional travel experiences that create lasting memories, 
                  foster cultural understanding, and inspire a lifelong love for exploration.
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="text-center">
              <CardHeader>
                <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-8 w-8" />
                </div>
                <CardTitle>Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To be the leading travel agency that connects people with the world's 
                  most beautiful destinations through personalized and sustainable tourism.
                </p>
              </CardContent>
            </Card>

            {/* Values */}
            <Card className="text-center">
              <CardHeader>
                <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8" />
                </div>
                <CardTitle>Our Values</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Integrity, excellence, and passion drive everything we do. 
                  We believe in responsible travel that benefits local communities.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Core Values Details */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-accent text-accent-foreground rounded-lg p-4 mb-4 inline-block">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="font-bold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-accent/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our passionate team of travel experts is dedicated to making your journey unforgettable. 
              With years of experience and extensive destination knowledge, we're here to guide you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
                  alt="Team Member"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <CardTitle>John Smith</CardTitle>
                <Badge variant="secondary">Founder & CEO</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  10+ years in travel industry. Specialized in Asian and European destinations.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
                  alt="Team Member"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <CardTitle>Sarah Johnson</CardTitle>
                <Badge variant="secondary">Head of Operations</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Expert in luxury travel and honeymoon packages. Fluent in 5 languages.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
                  alt="Team Member"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <CardTitle>Michael Chen</CardTitle>
                <Badge variant="secondary">Adventure Specialist</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Adventure and safari expert. Passionate about sustainable tourism.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
            <p className="text-muted-foreground">
              From humble beginnings to becoming a trusted travel partner
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block"></div>

              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex items-start">
                    {/* Timeline dot */}
                    <div className="hidden md:flex absolute left-6 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>
                    
                    {/* Content */}
                    <Card className="md:ml-16 w-full">
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <Badge className="bg-primary text-primary-foreground">
                            {milestone.year}
                          </Badge>
                          <CardTitle className="text-lg">{milestone.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Eri Tour?</h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              We're more than just a travel agency - we're your partners in creating 
              life-changing experiences that you'll treasure forever.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Personalized Service</h3>
                <p className="text-primary-foreground/80 text-sm">
                  Every itinerary is tailored to your preferences and interests.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">24/7 Support</h3>
                <p className="text-primary-foreground/80 text-sm">
                  Round-the-clock assistance whenever you need us.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Best Price Guarantee</h3>
                <p className="text-primary-foreground/80 text-sm">
                  Competitive prices with no hidden fees or surprises.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Local Partnerships</h3>
                <p className="text-primary-foreground/80 text-sm">
                  Strong relationships with local guides and vendors worldwide.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Safety First</h3>
                <p className="text-primary-foreground/80 text-sm">
                  Your safety and security are our highest priorities.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Sustainable Tourism</h3>
                <p className="text-primary-foreground/80 text-sm">
                  Committed to responsible travel that benefits local communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}