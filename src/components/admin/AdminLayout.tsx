import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { 
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet';
import { 
  LayoutDashboard, 
  Package, 
  MapPin, 
  Calendar, 
  BookOpen, 
  MessageSquare, 
  Users, 
  Settings, 
  LogOut,
  User,
  BarChart3,
  HelpCircle
} from 'lucide-react';

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/admin', description: 'Overview and analytics' },
  { id: 'packages', label: 'Tour Packages', icon: Package, path: '/admin/packages', description: 'Manage tour offerings' },
  { id: 'destinations', label: 'Destinations', icon: MapPin, path: '/admin/destinations', description: 'Manage travel locations' },
  { id: 'bookings', label: 'Bookings', icon: Calendar, path: '/admin/bookings', description: 'Customer reservations' },
  { id: 'blog', label: 'Blog Posts', icon: BookOpen, path: '/admin/blog', description: 'Content management' },
  { id: 'inquiries', label: 'Inquiries', icon: MessageSquare, path: '/admin/inquiries', description: 'Customer support' },
  { id: 'users', label: 'Users', icon: Users, path: '/admin/users', description: 'Staff management', adminOnly: true },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/admin/settings', description: 'System configuration', adminOnly: true },
];

export const AdminLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const visibleItems = sidebarItems.filter((item) => !('adminOnly' in item) || user?.role === 'admin');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActiveRoute = (path: string) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(path);
  };

  const getPageTitle = () => {
    const currentItem = sidebarItems.find(item => isActiveRoute(item.path));
    return currentItem?.label || 'Admin';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top navigation bar */}
      <header className="h-16 bg-white border-b flex items-center justify-between px-4 sm:px-6 sticky top-0 z-40">
        {/* Logo with drawer trigger */}
        <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="flex items-center space-x-3 hover:bg-gray-50 p-2">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-bold text-gray-900">Eri Tours Admin</span>
                <div className="text-xs text-gray-600 -mt-1">Management Portal</div>
              </div>
            </Button>
          </SheetTrigger>
          
          <SheetContent side="left" className="w-80 sm:w-96">
            <SheetHeader className="text-left">
              <SheetTitle className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">E</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">Eri Tours Admin</div>
                  <div className="text-sm text-gray-600">Management Portal</div>
                </div>
              </SheetTitle>
              <SheetDescription>
                Manage your travel agency operations and content from this admin dashboard.
              </SheetDescription>
            </SheetHeader>
            
            <div className="mt-8">
              <div className="space-y-2">
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = isActiveRoute(item.path);
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        navigate(item.path);
                        setIsDrawerOpen(false);
                      }}
                      className={`w-full flex items-start space-x-3 px-4 py-3 rounded-lg transition-colors text-left ${
                        isActive
                          ? 'bg-green-50 text-green-700 border-l-4 border-green-600'
                          : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="h-5 w-5 mt-0.5" />
                      <div>
                        <div className="font-medium">{item.label}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{item.description}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
              
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                      Quick Actions
                    </h3>
                    <div className="mt-3 space-y-2">
                      <button
                        onClick={() => {
                          navigate('/admin');
                          setIsDrawerOpen(false);
                        }}
                        className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                      >
                        <BarChart3 className="h-4 w-4" />
                        <span>View Dashboard</span>
                      </button>
                      <button
                        onClick={() => {
                          navigate('/admin/settings');
                          setIsDrawerOpen(false);
                        }}
                        className="w-full border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
                      >
                        <Settings className="h-4 w-4" />
                        <span>System Settings</span>
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                      Account
                    </h3>
                    <div className="mt-3 space-y-3">
                      {user && (
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback>
                              {user.name?.split(' ').map(n => n[0]).join('').toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-500 capitalize">{user.role}</div>
                          </div>
                        </div>
                      )}
                      
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        {/* Page title and user info */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:block">
            <h1 className="text-lg font-semibold text-gray-900">{getPageTitle()}</h1>
          </div>
          
          <div className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.avatar} alt={user?.name} />
              <AvatarFallback>
                {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="flex items-center space-x-2"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </header>

      {/* Page content */}
      <main className="p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
};