import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Calendar, Package, MessageSquare, DollarSign, Clock, MapPin } from 'lucide-react';
import { api, apiError } from '../../lib/api';
import { useAuth } from '../AuthContext';

interface Stats {
  bookings: { total: number; pending: number; confirmed: number; cancelled: number };
  revenue: { confirmed: number; pending: number };
  inquiries: { total: number; open: number };
  packages: { total: number; active: number };
  months: { month: string; bookings: number; revenue: number }[];
  topPackages: { title: string; bookings: number; price: number }[];
  recentBookings: any[];
  recentInquiries: any[];
}

const money = (n: number) => `$${(n || 0).toLocaleString()}`;

function timeAgo(iso: string) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 60) return `${Math.max(mins, 1)} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  const days = Math.round(hours / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'confirmed':
      return 'bg-green-100 text-green-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'cancelled':
      return 'bg-red-100 text-red-800';
    case 'open':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/stats')
      .then((res) => setStats(res.data.data))
      .catch((err) => setError(apiError(err, 'Could not load the dashboard')));
  }, []);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!stats) return <p className="text-gray-500">Loading dashboard…</p>;

  const cards = [
    { title: 'Total Bookings', value: stats.bookings.total, note: `${stats.bookings.pending} pending · ${stats.bookings.confirmed} confirmed`,
      icon: Calendar, color: 'text-blue-600', to: '/admin/bookings' },
    { title: 'Active Packages', value: stats.packages.active, note: `${stats.packages.total} in total`,
      icon: Package, color: 'text-green-600', to: '/admin/packages' },
    { title: 'Confirmed Revenue', value: money(stats.revenue.confirmed), note: `${money(stats.revenue.pending)} in pending requests`,
      icon: DollarSign, color: 'text-purple-600', to: '/admin/bookings' },
    { title: 'Open Inquiries', value: stats.inquiries.open, note: `${stats.inquiries.total} received in total`,
      icon: MessageSquare, color: 'text-orange-600', to: '/admin/inquiries' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back{user ? `, ${user.name.split(' ')[0]}` : ''}! Here's what's happening with your tours.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.title} to={stat.to}>
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                      <p className="text-sm text-gray-500 mt-2">{stat.note}</p>
                    </div>
                    <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Booking requests per month</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.months}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={32} />
                <Tooltip />
                <Bar dataKey="bookings" name="Bookings" fill="#0f766e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Most booked tours</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.topPackages.map((p) => (
              <div key={p.title} className="flex items-center justify-between text-sm">
                <span className="text-gray-800">{p.title}</span>
                <Badge variant="secondary">{p.bookings}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Recent Bookings</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.recentBookings.length === 0 && <p className="text-sm text-gray-500">No bookings yet.</p>}
              {stats.recentBookings.map((booking) => (
                <div key={booking._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{booking.customerName}</p>
                    <p className="text-sm text-gray-600">{booking.package || booking.destination || 'Custom trip'}</p>
                    <p className="text-xs text-gray-500">
                      {booking.departureDate ? `Departs ${new Date(booking.departureDate).toLocaleDateString()}` : timeAgo(booking.createdAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{booking.totalAmount ? money(booking.totalAmount) : 'Quote'}</p>
                    <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Inquiries */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5" />
              <span>Recent Inquiries</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.recentInquiries.length === 0 && <p className="text-sm text-gray-500">No inquiries yet.</p>}
              {stats.recentInquiries.map((inquiry) => (
                <div key={inquiry._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{inquiry.name}</p>
                    <p className="text-sm text-gray-600">{inquiry.subject || 'General question'}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{timeAgo(inquiry.createdAt)}</span>
                    </div>
                  </div>
                  <Badge className={getStatusColor(inquiry.status)}>{inquiry.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { to: '/admin/packages', icon: Package, color: 'text-blue-600', title: 'Manage Packages', text: 'Create or edit tour packages' },
              { to: '/admin/destinations', icon: MapPin, color: 'text-green-600', title: 'Destinations', text: 'Edit destination pages' },
              { to: '/admin/bookings', icon: Calendar, color: 'text-purple-600', title: 'View Bookings', text: 'Confirm and track bookings' },
              { to: '/admin/inquiries', icon: MessageSquare, color: 'text-orange-600', title: 'Check Inquiries', text: 'Reply to customer questions' },
            ].map((a) => (
              <Link key={a.to} to={a.to} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                <a.icon className={`h-8 w-8 ${a.color} mb-2`} />
                <h3 className="font-medium text-gray-900">{a.title}</h3>
                <p className="text-sm text-gray-600">{a.text}</p>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
