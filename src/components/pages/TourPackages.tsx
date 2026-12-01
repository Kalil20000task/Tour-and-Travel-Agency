import React, { useEffect, useState } from 'react';
import { api, TourPackage } from '../../lib/api';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  MapPin, 
  Clock, 
  Users, 
  Star, 
  ArrowRight, 
  Search,
  Filter,
  Grid3X3,
  List
} from 'lucide-react';

export function TourPackages() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [durationFilter, setDurationFilter] = useState('all');

  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    api.get('/packages')
      .then((res) => setPackages(res.data.data || []))
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  }, []);

  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || pkg.category === categoryFilter;
    const matchesPrice = priceFilter === 'all' || 
                        (priceFilter === 'budget' && pkg.price < 2000) ||
                        (priceFilter === 'mid' && pkg.price >= 2000 && pkg.price < 3500) ||
                        (priceFilter === 'luxury' && pkg.price >= 3500);
    const matchesDuration = durationFilter === 'all' ||
                           (durationFilter === 'short' && (pkg.durationDays || parseInt(pkg.duration)) <= 7) ||
                           (durationFilter === 'medium' && (pkg.durationDays || parseInt(pkg.duration)) > 7 && (pkg.durationDays || parseInt(pkg.duration)) <= 14) ||
                           (durationFilter === 'long' && (pkg.durationDays || parseInt(pkg.duration)) > 14);

    return matchesSearch && matchesCategory && matchesPrice && matchesDuration;
  });

  const PackageCard = ({ pkg, isListView = false }: { pkg: any, isListView?: boolean }) => (
    <Card className={`overflow-hidden hover:shadow-lg transition-shadow ${isListView ? 'flex' : ''}`}>
      <div className={`relative ${isListView ? 'w-64 flex-shrink-0' : ''}`}>
        <ImageWithFallback
          src={pkg.image}
          alt={pkg.title}
          className={`object-cover ${isListView ? 'w-full h-full' : 'w-full h-48'}`}
        />
        {pkg.originalPrice && pkg.originalPrice > pkg.price ? (
          <Badge className="absolute top-4 left-4 bg-yellow-500 text-black">
            Save ${(pkg.originalPrice - pkg.price).toLocaleString()}
          </Badge>
        ) : null}
        <Badge className="absolute top-4 right-4 bg-primary/80 text-primary-foreground">
          {pkg.category}
        </Badge>
      </div>
      
      <div className={isListView ? 'flex-1' : ''}>
        <CardHeader>
          <div className="flex justify-between items-start mb-2">
            <CardTitle className="text-lg">{pkg.title}</CardTitle>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm">{pkg.rating}</span>
              <span className="text-xs text-muted-foreground">({pkg.reviews})</span>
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
          
          {isListView && (
            <div className="mb-4">
              <h4 className="font-medium mb-2">Highlights:</h4>
              <div className="flex flex-wrap gap-1">
                {(pkg.highlights || []).slice(0, 4).map((highlight: string, idx: number) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {highlight}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex flex-wrap gap-2 mb-4">
            {(pkg.features || []).slice(0, isListView ? 4 : 3).map((feature: string, idx: number) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {feature}
              </Badge>
            ))}
          </div>

          <div className={`flex justify-between items-center ${isListView ? 'mt-auto' : ''}`}>
            <div>
              {pkg.originalPrice && pkg.originalPrice > pkg.price ? (
                <span className="text-sm text-muted-foreground line-through">
                  ${pkg.originalPrice.toLocaleString()}
                </span>
              ) : null}
              <span className="text-2xl font-bold text-primary ml-2">
                ${pkg.price.toLocaleString()}
              </span>
              <span className="text-sm text-muted-foreground">/person</span>
            </div>
            <Button size="sm" asChild>
              <Link to={`/packages/${pkg.slug}`}>
                View Details <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  );

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">East African Safari Packages</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our expertly crafted safari experiences across Uganda, Kenya, Tanzania, and Rwanda. 
            From gorilla trekking to the Great Migration, we bring you the best of East Africa.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-card rounded-lg p-6 mb-8 shadow-sm">
          <div className="grid md:grid-cols-5 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search safaris..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Primate">Primate Tracking</SelectItem>
                <SelectItem value="Wildlife">Wildlife Safari</SelectItem>
                <SelectItem value="Cultural">Cultural Tours</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priceFilter} onValueChange={setPriceFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="budget">Under $2,000</SelectItem>
                <SelectItem value="mid">$2,000 - $3,500</SelectItem>
                <SelectItem value="luxury">$3,500+</SelectItem>
              </SelectContent>
            </Select>

            <Select value={durationFilter} onValueChange={setDurationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Durations</SelectItem>
                <SelectItem value="short">1-7 Days</SelectItem>
                <SelectItem value="medium">8-14 Days</SelectItem>
                <SelectItem value="long">15+ Days</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {filteredPackages.length} of {packages.length} safari packages</span>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span>Sort by: Most Popular</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className={`${
          viewMode === 'grid' 
            ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' 
            : 'space-y-6'
        }`}>
          {filteredPackages.map((pkg) => (
            <PackageCard 
              key={pkg._id} 
              pkg={pkg} 
              isListView={viewMode === 'list'} 
            />
          ))}
        </div>

        {loading && (
          <div className="text-center py-12 text-muted-foreground">Loading tour packages…</div>
        )}

        {loadError && (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium mb-2">Tour packages could not be loaded</h3>
            <p className="text-muted-foreground">Please try again in a moment.</p>
          </div>
        )}

        {!loading && !loadError && filteredPackages.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium mb-2">No safari packages found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or search terms
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('all');
                setPriceFilter('all');
                setDurationFilter('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}