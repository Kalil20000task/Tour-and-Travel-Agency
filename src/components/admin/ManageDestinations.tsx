import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye,
  MapPin,
  Star,
  Image as ImageIcon,
  Save,
  X
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { getTypeColor, getStatusColor } from './utils/adminHelpers';

// Mock data for destinations
const initialDestinations = [
  {
    id: '1',
    name: 'Murchison Falls National Park',
    category: 'National Park',
    type: 'domestic',
    location: 'Northwestern Uganda',
    description: 'Uganda\'s largest national park, famous for the dramatic Murchison Falls where the Nile squeezes through a narrow gorge.',
    highlights: ['Murchison Falls', 'Game drives', 'Boat cruises', 'Wildlife viewing'],
    bestTime: 'December to February, June to September',
    activities: ['Game drives', 'Boat cruises', 'Hiking', 'Bird watching'],
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=300&h=200&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=300&fit=crop'
    ],
    rating: 4.8,
    packages: 3,
    status: 'active'
  },
  {
    id: '2',
    name: 'Bwindi Impenetrable Forest',
    category: 'Forest Reserve',
    type: 'domestic',
    location: 'Southwestern Uganda',
    description: 'A UNESCO World Heritage Site famous for mountain gorilla trekking experiences.',
    highlights: ['Mountain gorillas', 'Dense forest', 'Biodiversity', 'Cultural encounters'],
    bestTime: 'June to August, December to February',
    activities: ['Gorilla trekking', 'Bird watching', 'Nature walks', 'Cultural visits'],
    image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=300&h=200&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=300&fit=crop'
    ],
    rating: 4.9,
    packages: 2,
    status: 'active'
  },
  {
    id: '3',
    name: 'Lake Bunyonyi',
    category: 'Lake',
    type: 'domestic',
    location: 'Southwestern Uganda',
    description: 'Known as the "Lake of a Thousand Islands", perfect for relaxation and cultural experiences.',
    highlights: ['29 islands', 'Crystal clear water', 'Terraced hills', 'Cultural sites'],
    bestTime: 'Year-round destination',
    activities: ['Boat cruises', 'Island hopping', 'Swimming', 'Canoeing'],
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=300&h=200&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=300&fit=crop'
    ],
    rating: 4.7,
    packages: 2,
    status: 'active'
  },
  {
    id: '4',
    name: 'Serengeti National Park',
    category: 'National Park',
    type: 'international',
    location: 'Tanzania',
    description: 'World-famous for the Great Migration and abundant wildlife.',
    highlights: ['Great Migration', 'Big Five', 'Endless plains', 'Wildlife abundance'],
    bestTime: 'June to October',
    activities: ['Game drives', 'Hot air balloon', 'Wildlife photography', 'Cultural visits'],
    image: 'https://images.unsplash.com/photo-1549366021-9f761d040a94?w=300&h=200&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1549366021-9f761d040a94?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=300&fit=crop'
    ],
    rating: 4.9,
    packages: 1,
    status: 'active'
  }
];

interface Destination {
  id: string;
  name: string;
  category: string;
  type: 'domestic' | 'international';
  location: string;
  description: string;
  highlights: string[];
  bestTime: string;
  activities: string[];
  image: string;
  gallery: string[];
  rating: number;
  packages: number;
  status: 'active' | 'inactive';
}

export const ManageDestinations: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>(initialDestinations);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    type: 'domestic' as 'domestic' | 'international',
    location: '',
    description: '',
    highlights: [''],
    bestTime: '',
    activities: [''],
    image: '',
    gallery: [''],
    rating: 0,
    status: 'active' as 'active' | 'inactive'
  });

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dest.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || dest.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      type: 'domestic',
      location: '',
      description: '',
      highlights: [''],
      bestTime: '',
      activities: [''],
      image: '',
      gallery: [''],
      rating: 0,
      status: 'active'
    });
  };

  const handleAdd = () => {
    if (!formData.name || !formData.location) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newDestination: Destination = {
      ...formData,
      id: Date.now().toString(),
      highlights: formData.highlights.filter(h => h.trim() !== ''),
      activities: formData.activities.filter(a => a.trim() !== ''),
      gallery: formData.gallery.filter(g => g.trim() !== ''),
      packages: 0
    };

    setDestinations([...destinations, newDestination]);
    setIsAddDialogOpen(false);
    resetForm();
    toast.success('Destination added successfully!');
  };

  const handleEdit = (dest: Destination) => {
    setSelectedDestination(dest);
    setFormData({
      name: dest.name,
      category: dest.category,
      type: dest.type,
      location: dest.location,
      description: dest.description,
      highlights: dest.highlights.length > 0 ? dest.highlights : [''],
      bestTime: dest.bestTime,
      activities: dest.activities.length > 0 ? dest.activities : [''],
      image: dest.image,
      gallery: dest.gallery.length > 0 ? dest.gallery : [''],
      rating: dest.rating,
      status: dest.status
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!selectedDestination) return;

    if (!formData.name || !formData.location) {
      toast.error('Please fill in all required fields');
      return;
    }

    const updatedDestinations = destinations.map(dest =>
      dest.id === selectedDestination.id
        ? { 
            ...dest, 
            ...formData,
            highlights: formData.highlights.filter(h => h.trim() !== ''),
            activities: formData.activities.filter(a => a.trim() !== ''),
            gallery: formData.gallery.filter(g => g.trim() !== '')
          }
        : dest
    );

    setDestinations(updatedDestinations);
    setIsEditDialogOpen(false);
    setSelectedDestination(null);
    resetForm();
    toast.success('Destination updated successfully!');
  };

  const handleDelete = (id: string) => {
    setDestinations(destinations.filter(dest => dest.id !== id));
    toast.success('Destination deleted successfully!');
  };

  const handleView = (dest: Destination) => {
    setSelectedDestination(dest);
    setIsViewDialogOpen(true);
  };

  const addArrayField = (field: 'highlights' | 'activities' | 'gallery') => {
    setFormData({
      ...formData,
      [field]: [...formData[field], '']
    });
  };

  const updateArrayField = (field: 'highlights' | 'activities' | 'gallery', index: number, value: string) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({
      ...formData,
      [field]: newArray
    });
  };

  const removeArrayField = (field: 'highlights' | 'activities' | 'gallery', index: number) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({
      ...formData,
      [field]: newArray.length > 0 ? newArray : ['']
    });
  };

  const toggleStatus = (id: string) => {
    const updatedDestinations = destinations.map(dest =>
      dest.id === id
        ? { ...dest, status: dest.status === 'active' ? 'inactive' as const : 'active' as const }
        : dest
    );
    setDestinations(updatedDestinations);
    toast.success('Destination status updated!');
  };

  const DestinationFormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`${isEdit ? 'edit-' : ''}name`}>Destination Name</Label>
          <Input
            id={`${isEdit ? 'edit-' : ''}name`}
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="Murchison Falls National Park"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${isEdit ? 'edit-' : ''}location`}>Location</Label>
          <Input
            id={`${isEdit ? 'edit-' : ''}location`}
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            placeholder="Northwestern Uganda"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`${isEdit ? 'edit-' : ''}category`}>Category</Label>
          <Input
            id={`${isEdit ? 'edit-' : ''}category`}
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            placeholder="National Park"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${isEdit ? 'edit-' : ''}type`}>Type</Label>
          <select
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value as 'domestic' | 'international'})}
            className="w-full px-3 py-2 border border-gray-200 rounded-md bg-white"
          >
            <option value="domestic">Domestic</option>
            <option value="international">International</option>
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${isEdit ? 'edit-' : ''}rating`}>Rating</Label>
          <Input
            id={`${isEdit ? 'edit-' : ''}rating`}
            type="number"
            min="0"
            max="5"
            step="0.1"
            value={formData.rating}
            onChange={(e) => setFormData({...formData, rating: parseFloat(e.target.value) || 0})}
            placeholder="4.5"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${isEdit ? 'edit-' : ''}description`}>Description</Label>
        <Textarea
          id={`${isEdit ? 'edit-' : ''}description`}
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          placeholder="Describe the destination..."
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label>Highlights</Label>
        {formData.highlights.map((highlight, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={highlight}
              onChange={(e) => updateArrayField('highlights', index, e.target.value)}
              placeholder="Enter highlight"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => removeArrayField('highlights', index)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => addArrayField('highlights')}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Highlight
        </Button>
      </div>

      <div className="space-y-2">
        <Label>Activities</Label>
        {formData.activities.map((activity, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={activity}
              onChange={(e) => updateArrayField('activities', index, e.target.value)}
              placeholder="Enter activity"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => removeArrayField('activities', index)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => addArrayField('activities')}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Activity
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`${isEdit ? 'edit-' : ''}bestTime`}>Best Time to Visit</Label>
          <Input
            id={`${isEdit ? 'edit-' : ''}bestTime`}
            value={formData.bestTime}
            onChange={(e) => setFormData({...formData, bestTime: e.target.value})}
            placeholder="June to September"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${isEdit ? 'edit-' : ''}image`}>Main Image URL</Label>
          <Input
            id={`${isEdit ? 'edit-' : ''}image`}
            value={formData.image}
            onChange={(e) => setFormData({...formData, image: e.target.value})}
            placeholder="https://images.unsplash.com/..."
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Gallery Images</Label>
        {formData.gallery.map((image, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={image}
              onChange={(e) => updateArrayField('gallery', index, e.target.value)}
              placeholder="https://images.unsplash.com/..."
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => removeArrayField('gallery', index)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => addArrayField('gallery')}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Image
        </Button>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${isEdit ? 'edit-' : ''}status`}>Status</Label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({...formData, status: e.target.value as 'active' | 'inactive'})}
          className="w-full px-3 py-2 border border-gray-200 rounded-md bg-white"
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Destinations</h1>
          <p className="text-gray-600 mt-2">Manage travel destinations and locations</p>
          <p className="mt-2 inline-block rounded-md bg-amber-50 border border-amber-200 px-3 py-1 text-sm text-amber-800">
            Preview: changes on this page are not saved to the server yet.
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Add Destination</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Destination</DialogTitle>
              <DialogDescription>
                Create a new travel destination for your packages.
              </DialogDescription>
            </DialogHeader>
            <DestinationFormFields />
            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAdd}>
                <Save className="h-4 w-4 mr-2" />
                Add Destination
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search destinations or locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-md bg-white"
              >
                <option value="all">All Types</option>
                <option value="domestic">Domestic</option>
                <option value="international">International</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDestinations.map((dest) => (
          <Card key={dest.id} className="overflow-hidden">
            <div className="relative">
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 right-4 flex space-x-2">
                <Badge className={getTypeColor(dest.type)}>
                  {dest.type}
                </Badge>
                <Badge 
                  className={`${getStatusColor(dest.status)} cursor-pointer`}
                  onClick={() => toggleStatus(dest.id)}
                >
                  {dest.status}
                </Badge>
              </div>
            </div>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{dest.name}</h3>
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <MapPin className="h-3 w-3" />
                    <span>{dest.location}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 line-clamp-2">{dest.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{dest.rating}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {dest.packages} packages
                  </div>
                </div>

                <div className="flex justify-between pt-2">
                  <Button variant="ghost" size="sm" onClick={() => handleView(dest)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleEdit(dest)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Destination</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{dest.name}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(dest.id)}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Destination</DialogTitle>
            <DialogDescription>
              Update the destination details.
            </DialogDescription>
          </DialogHeader>
          <DestinationFormFields isEdit={true} />
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdate}>
              <Save className="h-4 w-4 mr-2" />
              Update Destination
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Destination Details</DialogTitle>
          </DialogHeader>
          {selectedDestination && (
            <div className="space-y-4">
              <img
                src={selectedDestination.image}
                alt={selectedDestination.name}
                className="w-full h-64 object-cover rounded-lg"
              />
              <div>
                <h3 className="text-2xl font-bold">{selectedDestination.name}</h3>
                <p className="text-gray-600">{selectedDestination.location}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge className={getTypeColor(selectedDestination.type)}>
                    {selectedDestination.type}
                  </Badge>
                  <Badge className={getStatusColor(selectedDestination.status)}>
                    {selectedDestination.status}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span>{selectedDestination.rating}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Description</h4>
                <p className="text-gray-600">{selectedDestination.description}</p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Highlights</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDestination.highlights.map((highlight, index) => (
                    <Badge key={index} variant="outline">{highlight}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Activities</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDestination.activities.map((activity, index) => (
                    <Badge key={index} variant="outline">{activity}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Best Time to Visit</h4>
                <p className="text-gray-600">{selectedDestination.bestTime}</p>
              </div>

              {selectedDestination.gallery.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2">Gallery</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedDestination.gallery.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`${selectedDestination.name} gallery ${index + 1}`}
                        className="w-full h-32 object-cover rounded"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          <div className="flex justify-end pt-4">
            <Button onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{destinations.length}</div>
            <div className="text-sm text-gray-600">Total Destinations</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {destinations.filter(d => d.type === 'domestic').length}
            </div>
            <div className="text-sm text-gray-600">Domestic</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {destinations.filter(d => d.type === 'international').length}
            </div>
            <div className="text-sm text-gray-600">International</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {(destinations.reduce((sum, d) => sum + d.rating, 0) / destinations.length).toFixed(1)}
            </div>
            <div className="text-sm text-gray-600">Avg Rating</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};