import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Switch } from '../ui/switch';
import { 
  Save,
  Building,
  Mail,
  Phone,
  MapPin,
  Globe,
  Facebook,
  Instagram,
  Twitter,
  CreditCard,
  Shield,
  Bell,
  Database,
  Download,
  Upload
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import {
  defaultCompanySettings,
  defaultSocialMedia,
  defaultPaymentSettings,
  defaultEmailSettings,
  defaultSecuritySettings,
  defaultWebsiteSettings,
  defaultNotificationSettings
} from './constants/settingsData';

export const AdminSettings: React.FC = () => {
  const [companySettings, setCompanySettings] = useState(defaultCompanySettings);
  const [socialMedia, setSocialMedia] = useState(defaultSocialMedia);
  const [paymentSettings, setPaymentSettings] = useState(defaultPaymentSettings);
  const [emailSettings, setEmailSettings] = useState(defaultEmailSettings);
  const [securitySettings, setSecuritySettings] = useState(defaultSecuritySettings);
  const [websiteSettings, setWebsiteSettings] = useState(defaultWebsiteSettings);
  const [notificationSettings, setNotificationSettings] = useState(defaultNotificationSettings);

  const handleSave = (section: string) => {
    toast.success(`${section} settings updated successfully!`);
  };

  const handleAction = (action: string) => {
    switch (action) {
      case 'export':
        toast.success('Data export initiated. You will receive an email when ready.');
        break;
      case 'import':
        toast.success('Data import completed successfully!');
        break;
      case 'testEmail':
        toast.success('Test email sent successfully!');
        break;
      case 'backup':
        toast.success('Backup initiated. This may take a few minutes.');
        break;
      default:
        break;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
        <p className="text-gray-600 mt-2">Configure your application settings and preferences</p>
          <p className="mt-2 inline-block rounded-md bg-amber-50 border border-amber-200 px-3 py-1 text-sm text-amber-800">
            Preview: changes on this page are not saved to the server yet.
          </p>
      </div>

      <Tabs defaultValue="company" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full lg:grid-cols-7">
          <TabsTrigger value="company" className="text-xs">Company</TabsTrigger>
          <TabsTrigger value="social" className="text-xs">Social</TabsTrigger>
          <TabsTrigger value="payment" className="text-xs">Payment</TabsTrigger>
          <TabsTrigger value="email" className="text-xs">Email</TabsTrigger>
          <TabsTrigger value="security" className="text-xs">Security</TabsTrigger>
          <TabsTrigger value="website" className="text-xs">Website</TabsTrigger>
          <TabsTrigger value="notifications" className="text-xs">Alerts</TabsTrigger>
        </TabsList>

        {/* Company Information */}
        <TabsContent value="company">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building className="h-5 w-5" />
                <span>Company Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    value={companySettings.name}
                    onChange={(e) => setCompanySettings({...companySettings, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={companySettings.email}
                    onChange={(e) => setCompanySettings({...companySettings, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={companySettings.description}
                  onChange={(e) => setCompanySettings({...companySettings, description: e.target.value})}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={companySettings.phone}
                    onChange={(e) => setCompanySettings({...companySettings, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={companySettings.website}
                    onChange={(e) => setCompanySettings({...companySettings, website: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={companySettings.address}
                  onChange={(e) => setCompanySettings({...companySettings, address: e.target.value})}
                  rows={2}
                />
              </div>

              <Button onClick={() => handleSave('Company')} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Company Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Social Media */}
        <TabsContent value="social">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-5 w-5" />
                <span>Social Media Links</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Facebook className="h-5 w-5 text-blue-600" />
                  <div className="flex-1">
                    <Label htmlFor="facebook">Facebook</Label>
                    <Input
                      id="facebook"
                      value={socialMedia.facebook}
                      onChange={(e) => setSocialMedia({...socialMedia, facebook: e.target.value})}
                      placeholder="https://facebook.com/eritours"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Instagram className="h-5 w-5 text-pink-600" />
                  <div className="flex-1">
                    <Label htmlFor="instagram">Instagram</Label>
                    <Input
                      id="instagram"
                      value={socialMedia.instagram}
                      onChange={(e) => setSocialMedia({...socialMedia, instagram: e.target.value})}
                      placeholder="https://instagram.com/eritours"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Twitter className="h-5 w-5 text-blue-400" />
                  <div className="flex-1">
                    <Label htmlFor="twitter">Twitter</Label>
                    <Input
                      id="twitter"
                      value={socialMedia.twitter}
                      onChange={(e) => setSocialMedia({...socialMedia, twitter: e.target.value})}
                      placeholder="https://twitter.com/eritours"
                    />
                  </div>
                </div>
              </div>

              <Button onClick={() => handleSave('Social Media')} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Social Media Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Settings */}
        <TabsContent value="payment">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Payment Configuration</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Stripe Payments</Label>
                    <p className="text-sm text-gray-600">Accept credit cards via Stripe</p>
                  </div>
                  <Switch
                    checked={paymentSettings.stripeEnabled}
                    onCheckedChange={(checked) => setPaymentSettings({...paymentSettings, stripeEnabled: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>PayPal Payments</Label>
                    <p className="text-sm text-gray-600">Accept PayPal payments</p>
                  </div>
                  <Switch
                    checked={paymentSettings.paypalEnabled}
                    onCheckedChange={(checked) => setPaymentSettings({...paymentSettings, paypalEnabled: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Mobile Money</Label>
                    <p className="text-sm text-gray-600">Local mobile money payments</p>
                  </div>
                  <Switch
                    checked={paymentSettings.mobileMoney}
                    onCheckedChange={(checked) => setPaymentSettings({...paymentSettings, mobileMoney: checked})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <select
                      value={paymentSettings.currency}
                      onChange={(e) => setPaymentSettings({...paymentSettings, currency: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-200 rounded-md bg-white"
                    >
                      <option value="USD">USD - US Dollar</option>
                      <option value="UGX">UGX - Ugandan Shilling</option>
                      <option value="EUR">EUR - Euro</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="taxRate">Tax Rate (%)</Label>
                    <Input
                      id="taxRate"
                      type="number"
                      value={paymentSettings.taxRate}
                      onChange={(e) => setPaymentSettings({...paymentSettings, taxRate: parseInt(e.target.value) || 0})}
                    />
                  </div>
                </div>
              </div>

              <Button onClick={() => handleSave('Payment')} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Payment Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Email Settings */}
        <TabsContent value="email">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="h-5 w-5" />
                <span>Email Configuration</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="smtpHost">SMTP Host</Label>
                  <Input
                    id="smtpHost"
                    value={emailSettings.smtpHost}
                    onChange={(e) => setEmailSettings({...emailSettings, smtpHost: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtpPort">SMTP Port</Label>
                  <Input
                    id="smtpPort"
                    value={emailSettings.smtpPort}
                    onChange={(e) => setEmailSettings({...emailSettings, smtpPort: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-gray-600">Send automated emails</p>
                  </div>
                  <Switch
                    checked={emailSettings.enableNotifications}
                    onCheckedChange={(checked) => setEmailSettings({...emailSettings, enableNotifications: checked})}
                  />
                </div>
              </div>

              <div className="flex space-x-2">
                <Button onClick={() => handleSave('Email')} className="flex-1">
                  <Save className="h-4 w-4 mr-2" />
                  Save Email Settings
                </Button>
                <Button variant="outline" onClick={() => handleAction('testEmail')}>
                  Test Email
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Security & Privacy</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-gray-600">Require 2FA for admin accounts</p>
                  </div>
                  <Switch
                    checked={securitySettings.twoFactorAuth}
                    onCheckedChange={(checked) => setSecuritySettings({...securitySettings, twoFactorAuth: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable Backups</Label>
                    <p className="text-sm text-gray-600">Automatic data backups</p>
                  </div>
                  <Switch
                    checked={securitySettings.enableBackups}
                    onCheckedChange={(checked) => setSecuritySettings({...securitySettings, enableBackups: checked})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                    <Input
                      id="sessionTimeout"
                      type="number"
                      value={securitySettings.sessionTimeout}
                      onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: parseInt(e.target.value) || 30})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="loginAttempts">Max Login Attempts</Label>
                    <Input
                      id="loginAttempts"
                      type="number"
                      value={securitySettings.loginAttempts}
                      onChange={(e) => setSecuritySettings({...securitySettings, loginAttempts: parseInt(e.target.value) || 5})}
                    />
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button onClick={() => handleSave('Security')} className="flex-1">
                  <Save className="h-4 w-4 mr-2" />
                  Save Security Settings
                </Button>
                <Button variant="outline" onClick={() => handleAction('backup')}>
                  Backup Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Website Settings */}
        <TabsContent value="website">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-5 w-5" />
                <span>Website Configuration</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Maintenance Mode</Label>
                    <p className="text-sm text-gray-600">Put website in maintenance mode</p>
                  </div>
                  <Switch
                    checked={websiteSettings.maintenanceMode}
                    onCheckedChange={(checked) => setWebsiteSettings({...websiteSettings, maintenanceMode: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Blog Enabled</Label>
                    <p className="text-sm text-gray-600">Enable blog functionality</p>
                  </div>
                  <Switch
                    checked={websiteSettings.blogEnabled}
                    onCheckedChange={(checked) => setWebsiteSettings({...websiteSettings, blogEnabled: checked})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="googleAnalytics">Google Analytics ID</Label>
                  <Input
                    id="googleAnalytics"
                    value={websiteSettings.googleAnalytics}
                    onChange={(e) => setWebsiteSettings({...websiteSettings, googleAnalytics: e.target.value})}
                    placeholder="UA-XXXXXXX-1"
                  />
                </div>
              </div>

              <Button onClick={() => handleSave('Website')} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Website Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Notification Preferences</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>New Bookings</Label>
                    <p className="text-sm text-gray-600">Notify when new bookings are made</p>
                  </div>
                  <Switch
                    checked={notificationSettings.newBookings}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, newBookings: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>New Inquiries</Label>
                    <p className="text-sm text-gray-600">Notify when customers send inquiries</p>
                  </div>
                  <Switch
                    checked={notificationSettings.newInquiries}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, newInquiries: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Payment Received</Label>
                    <p className="text-sm text-gray-600">Notify when payments are received</p>
                  </div>
                  <Switch
                    checked={notificationSettings.paymentReceived}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, paymentReceived: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>System Alerts</Label>
                    <p className="text-sm text-gray-600">Important system notifications</p>
                  </div>
                  <Switch
                    checked={notificationSettings.systemAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, systemAlerts: checked})}
                  />
                </div>
              </div>

              <Button onClick={() => handleSave('Notification')} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Notification Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Database className="h-5 w-5" />
            <span>Data Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <Button variant="outline" onClick={() => handleAction('export')}>
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
            <Button variant="outline" onClick={() => handleAction('import')}>
              <Upload className="h-4 w-4 mr-2" />
              Import Data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};