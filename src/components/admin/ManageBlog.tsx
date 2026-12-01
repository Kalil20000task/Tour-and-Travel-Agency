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
  Calendar,
  User,
  Save,
  X,
  FileText,
  Tag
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
import { blogCategories } from './constants/settingsData';
import { formatDate, generateSlug } from './utils/adminHelpers';

// Mock data for blog posts
const initialPosts = [
  {
    id: '1',
    title: 'Ultimate Guide to Gorilla Trekking in Uganda',
    slug: 'ultimate-guide-gorilla-trekking-uganda',
    excerpt: 'Everything you need to know about planning your gorilla trekking adventure in Bwindi Impenetrable Forest.',
    content: `Gorilla trekking in Uganda is one of the world's most extraordinary wildlife experiences. Located in Bwindi Impenetrable Forest, this UNESCO World Heritage Site is home to nearly half of the world's remaining mountain gorillas.

**Planning Your Trek**

The best time to visit is during the dry seasons: June to August and December to February. However, gorilla trekking is possible year-round.

**What to Expect**

- Early morning start (7:30 AM briefing)
- 2-8 hours of hiking through dense forest
- 1 hour with the gorilla family once found
- Professional guides and trackers

**Essential Packing List**

- Sturdy hiking boots
- Long pants and long-sleeved shirt
- Rain jacket
- Garden gloves
- Walking stick (provided)
- Camera (no flash)

**Booking Your Permit**

Gorilla permits cost $700 per person and should be booked well in advance. Permits are limited to 8 people per gorilla family per day.`,
    author: 'Sarah Johnson',
    category: 'Wildlife',
    tags: ['gorilla trekking', 'Uganda', 'wildlife', 'Bwindi'],
    featuredImage: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600&h=400&fit=crop',
    status: 'published',
    publishedAt: '2024-02-20T10:00:00Z',
    createdAt: '2024-02-18T15:30:00Z',
    updatedAt: '2024-02-20T10:00:00Z',
    views: 1250,
    likes: 89
  },
  {
    id: '2',
    title: 'Discovering the Hidden Gems of Lake Bunyonyi',
    slug: 'discovering-hidden-gems-lake-bunyonyi',
    excerpt: 'Explore the stunning islands and cultural heritage of Uganda\'s deepest lake.',
    content: `Lake Bunyonyi, known as the "Lake of a Thousand Islands," is one of Uganda's most beautiful destinations. With 29 islands scattered across its crystal-clear waters, this lake offers a perfect blend of natural beauty and cultural experiences.

**The Islands**

Each island has its own unique story and significance:

- **Akampene Island**: Known as "Punishment Island"
- **Bushara Island**: Perfect for camping and bird watching
- **Kyahugye Island**: Home to a local school

**Activities**

- Island hopping by dugout canoe
- Swimming in bilharzia-free waters
- Bird watching (over 200 species)
- Community cultural walks
- Canoeing and kayaking

**Best Time to Visit**

Lake Bunyonyi is a year-round destination, but the dry seasons offer the best weather for outdoor activities.`,
    author: 'Michael Chen',
    category: 'Destinations',
    tags: ['Lake Bunyonyi', 'islands', 'culture', 'Uganda'],
    featuredImage: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=600&h=400&fit=crop',
    status: 'published',
    publishedAt: '2024-02-15T14:00:00Z',
    createdAt: '2024-02-10T09:15:00Z',
    updatedAt: '2024-02-15T14:00:00Z',
    views: 890,
    likes: 67
  },
  {
    id: '3',
    title: 'Planning Your East African Safari Adventure',
    slug: 'planning-east-african-safari-adventure',
    excerpt: 'A comprehensive guide to planning the perfect safari across Uganda, Kenya, and Tanzania.',
    content: `East Africa offers some of the world's most spectacular safari experiences. From Uganda's mountain gorillas to Kenya's Great Migration, this region is a wildlife enthusiast's paradise.

**Draft content for multi-country safari planning...**`,
    author: 'Emma Wilson',
    category: 'Travel Tips',
    tags: ['safari', 'East Africa', 'planning', 'wildlife'],
    featuredImage: 'https://images.unsplash.com/photo-1549366021-9f761d040a94?w=600&h=400&fit=crop',
    status: 'draft',
    publishedAt: null,
    createdAt: '2024-02-25T11:20:00Z',
    updatedAt: '2024-02-25T16:45:00Z',
    views: 0,
    likes: 0
  },
  {
    id: '4',
    title: 'Sustainable Tourism in Uganda: Making a Difference',
    slug: 'sustainable-tourism-uganda-making-difference',
    excerpt: 'How responsible travel helps conserve Uganda\'s natural heritage and support local communities.',
    content: `Sustainable tourism in Uganda goes beyond just visiting beautiful places. It's about traveling in a way that conserves the environment, respects local cultures, and provides economic benefits to communities.

**Conservation Impact**

Tourism revenue directly funds conservation efforts:
- Gorilla conservation programs
- Anti-poaching initiatives
- Habitat protection
- Research and monitoring

**Community Benefits**

- Employment opportunities for locals
- Support for local schools and health centers
- Cultural preservation
- Women's cooperatives

**How You Can Help**

- Choose certified eco-lodges
- Hire local guides
- Buy local crafts and products
- Respect wildlife and environments
- Follow Leave No Trace principles`,
    author: 'David Brown',
    category: 'Conservation',
    tags: ['sustainable tourism', 'conservation', 'community', 'Uganda'],
    featuredImage: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop',
    status: 'published',
    publishedAt: '2024-02-10T08:30:00Z',
    createdAt: '2024-02-05T13:45:00Z',
    updatedAt: '2024-02-10T08:30:00Z',
    views: 456,
    likes: 34
  }
];

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  featuredImage: string;
  status: 'draft' | 'published';
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  views: number;
  likes: number;
}

export const ManageBlog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: '',
    category: '',
    tags: [''],
    featuredImage: '',
    status: 'draft' as 'draft' | 'published'
  });

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || post.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || post.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const resetForm = () => {
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      author: '',
      category: '',
      tags: [''],
      featuredImage: '',
      status: 'draft'
    });
  };

  const handleAdd = () => {
    if (!formData.title || !formData.content || !formData.author) {
      toast.error('Please fill in all required fields');
      return;
    }

    const now = new Date().toISOString();
    const newPost: BlogPost = {
      id: Date.now().toString(),
      title: formData.title,
      slug: generateSlug(formData.title),
      excerpt: formData.excerpt,
      content: formData.content,
      author: formData.author,
      category: formData.category,
      tags: formData.tags.filter(tag => tag.trim() !== ''),
      featuredImage: formData.featuredImage,
      status: formData.status,
      publishedAt: formData.status === 'published' ? now : null,
      createdAt: now,
      updatedAt: now,
      views: 0,
      likes: 0
    };

    setPosts([newPost, ...posts]);
    setIsAddDialogOpen(false);
    resetForm();
    toast.success('Blog post created successfully!');
  };

  const handleEdit = (post: BlogPost) => {
    setSelectedPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      author: post.author,
      category: post.category,
      tags: post.tags.length > 0 ? post.tags : [''],
      featuredImage: post.featuredImage,
      status: post.status
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!selectedPost) return;

    if (!formData.title || !formData.content || !formData.author) {
      toast.error('Please fill in all required fields');
      return;
    }

    const updatedPosts = posts.map(post =>
      post.id === selectedPost.id
        ? {
            ...post,
            title: formData.title,
            slug: generateSlug(formData.title),
            excerpt: formData.excerpt,
            content: formData.content,
            author: formData.author,
            category: formData.category,
            tags: formData.tags.filter(tag => tag.trim() !== ''),
            featuredImage: formData.featuredImage,
            status: formData.status,
            updatedAt: new Date().toISOString(),
            publishedAt: formData.status === 'published' && !post.publishedAt 
              ? new Date().toISOString() 
              : post.publishedAt
          }
        : post
    );

    setPosts(updatedPosts);
    setIsEditDialogOpen(false);
    setSelectedPost(null);
    resetForm();
    toast.success('Blog post updated successfully!');
  };

  const handleDelete = (id: string) => {
    setPosts(posts.filter(post => post.id !== id));
    toast.success('Blog post deleted successfully!');
  };

  const handleView = (post: BlogPost) => {
    setSelectedPost(post);
    setIsViewDialogOpen(true);
  };

  const toggleStatus = (id: string) => {
    const updatedPosts = posts.map(post =>
      post.id === id
        ? {
            ...post,
            status: post.status === 'published' ? 'draft' as const : 'published' as const,
            publishedAt: post.status === 'draft' ? new Date().toISOString() : post.publishedAt,
            updatedAt: new Date().toISOString()
          }
        : post
    );
    setPosts(updatedPosts);
    toast.success('Post status updated!');
  };

  const addTag = () => {
    setFormData({
      ...formData,
      tags: [...formData.tags, '']
    });
  };

  const updateTag = (index: number, value: string) => {
    const newTags = [...formData.tags];
    newTags[index] = value;
    setFormData({
      ...formData,
      tags: newTags
    });
  };

  const removeTag = (index: number) => {
    const newTags = formData.tags.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      tags: newTags.length > 0 ? newTags : ['']
    });
  };

  const getStatusColor = (status: string) => {
    return status === 'published' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-yellow-100 text-yellow-800';
  };

  const FormFields = ({ isEdit = false }: { isEdit?: boolean }) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`${isEdit ? 'edit-' : ''}title`}>Title *</Label>
          <Input
            id={`${isEdit ? 'edit-' : ''}title`}
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            placeholder="Ultimate Guide to Gorilla Trekking"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${isEdit ? 'edit-' : ''}author`}>Author *</Label>
          <Input
            id={`${isEdit ? 'edit-' : ''}author`}
            value={formData.author}
            onChange={(e) => setFormData({...formData, author: e.target.value})}
            placeholder="Sarah Johnson"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${isEdit ? 'edit-' : ''}excerpt`}>Excerpt</Label>
        <Textarea
          id={`${isEdit ? 'edit-' : ''}excerpt`}
          value={formData.excerpt}
          onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
          placeholder="Brief description of the blog post..."
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${isEdit ? 'edit-' : ''}content`}>Content *</Label>
        <Textarea
          id={`${isEdit ? 'edit-' : ''}content`}
          value={formData.content}
          onChange={(e) => setFormData({...formData, content: e.target.value})}
          placeholder="Write your blog post content here..."
          rows={10}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`${isEdit ? 'edit-' : ''}category`}>Category</Label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            className="w-full px-3 py-2 border border-gray-200 rounded-md bg-white"
          >
            <option value="">Select category</option>
            {blogCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${isEdit ? 'edit-' : ''}featuredImage`}>Featured Image URL</Label>
          <Input
            id={`${isEdit ? 'edit-' : ''}featuredImage`}
            value={formData.featuredImage}
            onChange={(e) => setFormData({...formData, featuredImage: e.target.value})}
            placeholder="https://images.unsplash.com/..."
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Tags</Label>
        {formData.tags.map((tag, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={tag}
              onChange={(e) => updateTag(index, e.target.value)}
              placeholder="Enter tag"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => removeTag(index)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addTag}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Tag
        </Button>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${isEdit ? 'edit-' : ''}status`}>Status</Label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({...formData, status: e.target.value as 'draft' | 'published'})}
          className="w-full px-3 py-2 border border-gray-200 rounded-md bg-white"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Blog Management</h1>
          <p className="text-gray-600 mt-2">Create and manage travel blog posts</p>
          <p className="mt-2 inline-block rounded-md bg-amber-50 border border-amber-200 px-3 py-1 text-sm text-amber-800">
            Preview: changes on this page are not saved to the server yet.
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>New Blog Post</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Blog Post</DialogTitle>
              <DialogDescription>
                Write a new blog post for your travel website.
              </DialogDescription>
            </DialogHeader>
            <FormFields />
            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAdd}>
                <Save className="h-4 w-4 mr-2" />
                Create Post
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{posts.length}</div>
            <div className="text-sm text-gray-600">Total Posts</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {posts.filter(p => p.status === 'published').length}
            </div>
            <div className="text-sm text-gray-600">Published</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {posts.filter(p => p.status === 'draft').length}
            </div>
            <div className="text-sm text-gray-600">Drafts</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {posts.reduce((sum, p) => sum + p.views, 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Views</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search posts, authors, or content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-md bg-white"
              >
                <option value="all">All Status</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-md bg-white"
              >
                <option value="all">All Categories</option>
                {blogCategories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Posts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Blog Posts ({filteredPosts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Post</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Published</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPosts.map((post) => (
                  <TableRow key={post.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        {post.featuredImage && (
                          <img
                            src={post.featuredImage}
                            alt={post.title}
                            className="w-12 h-12 rounded object-cover"
                          />
                        )}
                        <div className="max-w-xs">
                          <p className="font-medium text-gray-900 truncate">{post.title}</p>
                          <p className="text-sm text-gray-500 truncate">{post.excerpt}</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {post.tags.slice(0, 2).map((tag, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            {post.tags.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{post.tags.length - 2}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{post.author}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{post.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={`${getStatusColor(post.status)} cursor-pointer`}
                        onClick={() => toggleStatus(post.id)}
                      >
                        {post.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(post.publishedAt)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{post.views.toLocaleString()}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm" onClick={() => handleView(post)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(post)}>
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
                              <AlertDialogTitle>Delete Blog Post</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete "{post.title}"? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(post.id)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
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
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Blog Post</DialogTitle>
            <DialogDescription>
              Update the blog post content and settings.
            </DialogDescription>
          </DialogHeader>
          <FormFields isEdit={true} />
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdate}>
              <Save className="h-4 w-4 mr-2" />
              Update Post
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Blog Post Preview</DialogTitle>
          </DialogHeader>
          {selectedPost && (
            <div className="space-y-4">
              {selectedPost.featuredImage && (
                <img
                  src={selectedPost.featuredImage}
                  alt={selectedPost.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
              )}
              
              <div>
                <h1 className="text-3xl font-bold mb-2">{selectedPost.title}</h1>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <span>By {selectedPost.author}</span>
                  <span>•</span>
                  <span>{formatDate(selectedPost.publishedAt)}</span>
                  <span>•</span>
                  <Badge variant="outline">{selectedPost.category}</Badge>
                  <span>•</span>
                  <Badge className={getStatusColor(selectedPost.status)}>
                    {selectedPost.status}
                  </Badge>
                </div>
                
                <p className="text-lg text-gray-600 mb-6">{selectedPost.excerpt}</p>
                
                <div className="prose max-w-none">
                  <div className="whitespace-pre-wrap">{selectedPost.content}</div>
                </div>
                
                <div className="mt-6 pt-6 border-t">
                  <div className="flex flex-wrap gap-2">
                    {selectedPost.tags.map((tag, index) => (
                      <Badge key={index} variant="outline">
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="mt-4 flex items-center space-x-4 text-sm text-gray-600">
                  <span>{selectedPost.views} views</span>
                  <span>•</span>
                  <span>{selectedPost.likes} likes</span>
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end pt-4">
            <Button onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};