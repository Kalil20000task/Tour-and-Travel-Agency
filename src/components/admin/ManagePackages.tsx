import React, { useEffect, useState } from 'react';
import { api, apiError, TourPackage } from '../../lib/api';
import { useAuth } from '../AuthContext';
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
  Clock,
  Users,
  DollarSign,
  Save,
  X
} from 'lucide-react';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { toast } from 'sonner@2.0.3';

// The admin form edits a simplified view of a package (itinerary as "Day N: ..." lines).
const toForm = (p: TourPackage): Package => ({
  id: p._id,
  name: p.title,
  destination: p.destination,
  duration: p.duration,
  maxGroup: p.maxGroup || 0,
  price: p.price,
  status: p.status,
  bookings: p.bookings || 0,
  description: p.description || '',
  itinerary: (p.itinerary || []).map((d) => `Day ${d.day}: ${d.title}${d.description ? ` - ${d.description}` : ''}`).join('\n'),
  image: p.image || '',
});

const toApi = (f: Omit<Package, 'id' | 'bookings'>) => ({
  title: f.name,
  destination: f.destination,
  duration: f.duration,
  maxGroup: f.maxGroup || undefined,
  price: f.price,
  status: f.status,
  description: f.description,
  image: f.image || undefined,
  images: f.image ? [f.image] : undefined,
  itinerary: f.itinerary
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => {
      const m = line.match(/^Day\s*(\d+)\s*[:.-]\s*(.*)$/i);
      const text = m ? m[2] : line;
      const [title, ...rest] = text.split(' - ');
      return { day: m ? Number(m[1]) : i + 1, title: title.trim(), description: rest.join(' - ').trim() };
    }),
});

interface Package {
  id: string;
  name: string;
  destination: string;
  duration: string;
  maxGroup: number;
  price: number;
  status: 'active' | 'inactive';
  bookings: number;
  description: string;
  itinerary: string;
  image: string;
}

export const ManagePackages: React.FC = () => {
  const [packages, setPackages] = useState<Package[]>([]);
  const { user } = useAuth();

  const load = async () => {
    try {
      const res = await api.get('/packages');
      setPackages((res.data.data || []).map(toForm));
    } catch (err) {
      toast.error(apiError(err, 'Failed to load packages'));
    }
  };

  useEffect(() => {
    load();
  }, []);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    destination: '',
    duration: '',
    maxGroup: 0,
    price: 0,
    description: '',
    itinerary: '',
    image: '',
    status: 'active' as 'active' | 'inactive'
  });

  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || pkg.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const resetForm = () => {
    setFormData({
      name: '',
      destination: '',
      duration: '',
      maxGroup: 0,
      price: 0,
      description: '',
      itinerary: '',
      image: '',
      status: 'active'
    });
  };

  const handleAdd = async () => {
    if (!formData.name || !formData.destination || !formData.duration) {
      toast.error('Please fill in name, destination and duration');
      return;
    }
    try {
      await api.post('/packages', toApi(formData));
      setIsAddDialogOpen(false);
      resetForm();
      toast.success('Package added successfully!');
      load();
    } catch (err) {
      toast.error(apiError(err, 'Failed to add package'));
    }
  };

  const handleEdit = (pkg: Package) => {
    setSelectedPackage(pkg);
    setFormData({
      name: pkg.name,
      destination: pkg.destination,
      duration: pkg.duration,
      maxGroup: pkg.maxGroup,
      price: pkg.price,
      description: pkg.description,
      itinerary: pkg.itinerary,
      image: pkg.image,
      status: pkg.status
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdate = async () => {
    if (!selectedPackage) return;
    try {
      await api.put(`/packages/${selectedPackage.id}`, toApi(formData));
      setIsEditDialogOpen(false);
      setSelectedPackage(null);
      resetForm();
      toast.success('Package updated successfully!');
      load();
    } catch (err) {
      toast.error(apiError(err, 'Failed to update package'));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/packages/${id}`);
      toast.success('Package deleted successfully!');
      load();
    } catch (err) {
      toast.error(apiError(err, 'Failed to delete package'));
    }
  };

  const handleView = (pkg: Package) => {
    setSelectedPackage(pkg);
    setIsViewDialogOpen(true);
  };

  const toggleStatus = async (id: string) => {
    const pkg = packages.find((p) => p.id === id);
    if (!pkg) return;
    try {
      await api.put(`/packages/${id}`, { status: pkg.status === 'active' ? 'inactive' : 'active' });
      toast.success('Package status updated!');
      load();
    } catch (err) {
      toast.error(apiError(err, 'Failed to update status'));
    }
  };

  const getStatusColor = (status: string) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tour Packages</h1>
          <p className="text-gray-600 mt-2">Manage your tour packages and itineraries</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Add New Package</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Tour Package</DialogTitle>
              <DialogDescription>
                Create a new tour package for your customers.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Package Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="3-Day Safari Adventure"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <Input
                    id="destination"
                    value={formData.destination}
                    onChange={(e) => setFormData({...formData, destination: e.target.value})}
                    placeholder="Murchison Falls National Park"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                    placeholder="3 days"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxGroup">Max Group Size</Label>
                  <Input
                    id="maxGroup"
                    type="number"
                    value={formData.maxGroup}
                    onChange={(e) => setFormData({...formData, maxGroup: parseInt(e.target.value) || 0})}
                    placeholder="8"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Price ($)</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: parseInt(e.target.value) || 0})}
                    placeholder="1250"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Describe the tour package..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="itinerary">Itinerary</Label>
                <Textarea
                  id="itinerary"
                  value={formData.itinerary}
                  onChange={(e) => setFormData({...formData, itinerary: e.target.value})}
                  placeholder="Day 1: Arrival and park entry..."
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="image">Image URL</Label>
                  <Input
                    id="image"
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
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
            </div>
            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAdd}>
                <Save className="h-4 w-4 mr-2" />
                Add Package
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
                  placeholder="Search packages or destinations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-md bg-white"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Packages Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Packages ({filteredPackages.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Package</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Group Size</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Bookings</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPackages.map((pkg) => (
                  <TableRow key={pkg.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <img
                          src={pkg.image}
                          alt={pkg.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{pkg.name}</p>
                          <p className="text-sm text-gray-500">ID: {pkg.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{pkg.destination}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{pkg.duration}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Max {pkg.maxGroup}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <DollarSign className="h-4 w-4 text-gray-400" />
                        <span className="font-semibold text-gray-900">{pkg.price}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={`${getStatusColor(pkg.status)} cursor-pointer`}
                        onClick={() => toggleStatus(pkg.id)}
                      >
                        {pkg.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{pkg.bookings}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm" onClick={() => handleView(pkg)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(pkg)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        {user?.role === 'admin' && (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Package</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete "{pkg.name}"? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(pkg.id)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Tour Package</DialogTitle>
            <DialogDescription>
              Update the tour package details.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Package Name</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-destination">Destination</Label>
                <Input
                  id="edit-destination"
                  value={formData.destination}
                  onChange={(e) => setFormData({...formData, destination: e.target.value})}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-duration">Duration</Label>
                <Input
                  id="edit-duration"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-maxGroup">Max Group Size</Label>
                <Input
                  id="edit-maxGroup"
                  type="number"
                  value={formData.maxGroup}
                  onChange={(e) => setFormData({...formData, maxGroup: parseInt(e.target.value) || 0})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-price">Price ($)</Label>
                <Input
                  id="edit-price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: parseInt(e.target.value) || 0})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-itinerary">Itinerary</Label>
              <Textarea
                id="edit-itinerary"
                value={formData.itinerary}
                onChange={(e) => setFormData({...formData, itinerary: e.target.value})}
                rows={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-image">Image URL</Label>
                <Input
                  id="edit-image"
                  value={formData.image}
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status">Status</Label>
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
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdate}>
              <Save className="h-4 w-4 mr-2" />
              Update Package
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Package Details</DialogTitle>
            <DialogDescription>
              View complete package information.
            </DialogDescription>
          </DialogHeader>
          {selectedPackage && (
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <img
                  src={selectedPackage.image}
                  alt={selectedPackage.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold">{selectedPackage.name}</h3>
                  <p className="text-gray-600">{selectedPackage.destination}</p>
                  <Badge className={getStatusColor(selectedPackage.status)}>
                    {selectedPackage.status}
                  </Badge>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Duration:</span> {selectedPackage.duration}
                </div>
                <div>
                  <span className="font-medium">Max Group:</span> {selectedPackage.maxGroup}
                </div>
                <div>
                  <span className="font-medium">Price:</span> ${selectedPackage.price}
                </div>
                <div>
                  <span className="font-medium">Bookings:</span> {selectedPackage.bookings}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <p className="text-gray-600 text-sm">{selectedPackage.description}</p>
              </div>

              <div>
                <h4 className="font-medium mb-2">Itinerary</h4>
                <div className="text-gray-600 text-sm whitespace-pre-line">
                  {selectedPackage.itinerary}
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end pt-4">
            <Button onClick={() => setIsViewDialogOpen(false)}>
              <X className="h-4 w-4 mr-2" />
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{packages.length}</div>
            <div className="text-sm text-gray-600">Total Packages</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {packages.filter(p => p.status === 'active').length}
            </div>
            <div className="text-sm text-gray-600">Active Packages</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {packages.reduce((sum, p) => sum + p.bookings, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Bookings</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              ${packages.reduce((sum, p) => sum + (p.price * p.bookings), 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Revenue</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};