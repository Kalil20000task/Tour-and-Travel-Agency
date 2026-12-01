export const roles = [
  { value: 'admin', label: 'Administrator', description: 'Full system access' },
  { value: 'manager', label: 'Manager', description: 'Manage operations' },
  { value: 'editor', label: 'Content Editor', description: 'Manage content' },
  { value: 'support', label: 'Support Agent', description: 'Customer support' },
  { value: 'guide', label: 'Tour Guide', description: 'Field operations' },
  { value: 'staff', label: 'Staff Member', description: 'Basic access' }
];

export const permissionOptions = [
  { value: 'all', label: 'All Permissions' },
  { value: 'packages', label: 'Manage Packages' },
  { value: 'destinations', label: 'Manage Destinations' },
  { value: 'bookings', label: 'Manage Bookings' },
  { value: 'blog', label: 'Manage Blog' },
  { value: 'inquiries', label: 'Manage Inquiries' },
  { value: 'users', label: 'Manage Users' },
  { value: 'settings', label: 'System Settings' }
];

export const blogCategories = [
  'Wildlife', 'Destinations', 'Travel Tips', 'Conservation', 'Culture', 'Adventure'
];

export const defaultCompanySettings = {
  name: 'Eri Tours and Travel',
  description: 'Discover the beauty of Uganda with expert-guided tours and safaris. Experience wildlife, culture, and adventure like never before.',
  address: 'Plot 123, Kampala Road, Kampala, Uganda',
  phone: '+256-700-123456',
  email: 'info@eritours.com',
  website: 'https://eritours.com',
  logo: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=200&h=200&fit=crop',
  founded: '2018',
  licenseNumber: 'UTA-2018-001'
};

export const defaultSocialMedia = {
  facebook: 'https://facebook.com/eritours',
  instagram: 'https://instagram.com/eritours',
  twitter: 'https://twitter.com/eritours',
  youtube: 'https://youtube.com/eritours',
  linkedin: 'https://linkedin.com/company/eritours'
};

export const defaultPaymentSettings = {
  stripeEnabled: true,
  stripePublicKey: 'pk_test_...',
  stripeSecretKey: 'sk_test_...',
  paypalEnabled: true,
  paypalClientId: 'sb_...',
  mobileMoney: true,
  bankTransfer: true,
  currency: 'USD',
  taxRate: 18
};

export const defaultEmailSettings = {
  smtpHost: 'smtp.gmail.com',
  smtpPort: '587',
  smtpUsername: 'noreply@eritours.com',
  smtpPassword: '••••••••',
  fromName: 'Eri Tours and Travel',
  fromEmail: 'noreply@eritours.com',
  enableNotifications: true,
  enableBookingConfirmations: true,
  enableNewsletters: true
};

export const defaultSecuritySettings = {
  twoFactorAuth: false,
  passwordExpiry: 90,
  sessionTimeout: 30,
  loginAttempts: 5,
  enableAuditLog: true,
  dataRetention: 365,
  enableBackups: true,
  backupFrequency: 'daily'
};

export const defaultWebsiteSettings = {
  maintenanceMode: false,
  googleAnalytics: 'UA-XXXXXXX-1',
  facebookPixel: '1234567890',
  enableCookieConsent: true,
  enableLiveChat: false,
  blogEnabled: true,
  reviewsEnabled: true,
  newsletterEnabled: true
};

export const defaultNotificationSettings = {
  newBookings: true,
  cancelledBookings: true,
  paymentReceived: true,
  newInquiries: true,
  newReviews: true,
  systemAlerts: true,
  maintenanceReminders: true,
  backupStatus: true
};