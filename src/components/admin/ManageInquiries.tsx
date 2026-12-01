import React, { useEffect, useState } from 'react';
import { api, apiError } from '../../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { 
  Search, 
  Mail,
  Clock,
  User,
  MessageSquare,
  Check,
  Eye,
  Send,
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
import { formatRelativeTime, getStatusColor, getPriorityColor } from './utils/adminHelpers';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  status: 'open' | 'closed';
  priority: 'high' | 'medium' | 'low';
  phone?: string;
  reply?: string;
}

export const ManageInquiries: React.FC = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  const load = async () => {
    try {
      const res = await api.get('/inquiries');
      setInquiries((res.data.data || []).map((i: any) => ({
        ...i, id: i._id, date: i.createdAt, subject: i.subject || 'General question', priority: i.priority || 'medium',
      })));
    } catch (err) {
      toast.error(apiError(err, 'Failed to load inquiries'));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const setStatus = async (id: string, status: 'open' | 'closed', extra: Record<string, string> = {}) => {
    try {
      await api.put(`/inquiries/${id}`, { status, ...extra });
      await load();
      return true;
    } catch (err) {
      toast.error(apiError(err, 'Failed to update inquiry'));
      return false;
    }
  };
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [replyMessage, setReplyMessage] = useState('');

  const filteredInquiries = inquiries.filter(inquiry => {
    const matchesSearch = inquiry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inquiry.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleResolve = async (id: string) => {
    if (await setStatus(id, 'closed')) toast.success('Inquiry marked as resolved!');
  };

  const handleReopen = async (id: string) => {
    if (await setStatus(id, 'open')) toast.success('Inquiry reopened!');
  };

  // Saves the reply on the inquiry and opens the staff member's email program with the reply ready to send.
  const handleSendReply = async () => {
    if (!replyMessage.trim() || !selectedInquiry) {
      toast.error('Please enter a reply message');
      return;
    }
    const inquiry = selectedInquiry;
    if (await setStatus(inquiry.id, 'closed', { reply: replyMessage.trim() })) {
      const subject = encodeURIComponent(`Re: ${inquiry.subject}`);
      const body = encodeURIComponent(`Dear ${inquiry.name},\n\n${replyMessage.trim()}\n\nBest regards,\nEri Tour & Travel`);
      window.location.href = `mailto:${inquiry.email}?subject=${subject}&body=${body}`;
      toast.success(`Reply saved - your email app opens to send it to ${inquiry.name}`);
      setReplyMessage('');
      setSelectedInquiry(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customer Inquiries</h1>
          <p className="text-gray-600 mt-2">Manage customer questions and support requests</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{inquiries.length}</div>
            <div className="text-sm text-gray-600">Total Inquiries</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {inquiries.filter(i => i.status === 'open').length}
            </div>
            <div className="text-sm text-gray-600">Open</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {inquiries.filter(i => i.status === 'closed').length}
            </div>
            <div className="text-sm text-gray-600">Resolved</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">
              {inquiries.filter(i => i.priority === 'high').length}
            </div>
            <div className="text-sm text-gray-600">High Priority</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inquiries List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search inquiries..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-md bg-white"
                >
                  <option value="all">All Status</option>
                  <option value="open">Open</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Inquiries Table */}
          <Card>
            <CardHeader>
              <CardTitle>Inquiries ({filteredInquiries.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInquiries.map((inquiry) => (
                      <TableRow 
                        key={inquiry.id}
                        className={selectedInquiry?.id === inquiry.id ? 'bg-blue-50' : ''}
                      >
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4 text-gray-400" />
                              <span className="font-medium text-gray-900">{inquiry.name}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Mail className="h-3 w-3" />
                              <span>{inquiry.email}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-xs">
                            <p className="font-medium text-gray-900 truncate">{inquiry.subject}</p>
                            <p className="text-sm text-gray-600 truncate">{inquiry.message}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getPriorityColor(inquiry.priority)}>
                            {inquiry.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(inquiry.status)}>
                            {inquiry.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1 text-sm text-gray-600">
                            <Clock className="h-3 w-3" />
                            <span>{formatRelativeTime(inquiry.date)}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => setSelectedInquiry(inquiry)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            {inquiry.status === 'open' ? (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-green-600"
                                onClick={() => handleResolve(inquiry.id)}
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                            ) : (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-blue-600"
                                onClick={() => handleReopen(inquiry.id)}
                              >
                                <X className="h-4 w-4" />
                              </Button>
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
        </div>

        {/* Inquiry Detail */}
        <div className="space-y-4">
          {selectedInquiry ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Inquiry Details</span>
                  <Badge className={getStatusColor(selectedInquiry.status)}>
                    {selectedInquiry.status}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900">Customer</h4>
                  <p className="text-gray-600">{selectedInquiry.name}</p>
                  <p className="text-sm text-gray-500">{selectedInquiry.email}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900">Subject</h4>
                  <p className="text-gray-600">{selectedInquiry.subject}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900">Message</h4>
                  <p className="text-gray-600 text-sm">{selectedInquiry.message}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900">Priority</h4>
                  <Badge className={getPriorityColor(selectedInquiry.priority)}>
                    {selectedInquiry.priority}
                  </Badge>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900">Date</h4>
                  <p className="text-gray-600 text-sm">
                    {new Date(selectedInquiry.date).toLocaleString()}
                  </p>
                </div>

                {selectedInquiry.status === 'open' && (
                  <div className="space-y-3 pt-4 border-t">
                    <h4 className="font-medium text-gray-900">Reply</h4>
                    <Textarea 
                      placeholder="Type your response..."
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      rows={4}
                    />
                    <div className="flex space-x-2">
                      <Button size="sm" onClick={handleSendReply}>
                        <Send className="h-4 w-4 mr-2" />
                        Send Reply
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleResolve(selectedInquiry.id)}
                      >
                        <Check className="h-4 w-4 mr-2" />
                        Mark Resolved
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="font-medium text-gray-900 mb-2">Select an Inquiry</h3>
                <p className="text-gray-600 text-sm">
                  Choose an inquiry from the list to view details and respond.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};