import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, apiError, TourPackage } from '../../lib/api';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { 
  CalendarDays, 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  CreditCard,
  Shield,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { format } from 'date-fns';

export function Booking() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    travelType: '',
    destination: '',
    departureDate: undefined as Date | undefined,
    returnDate: undefined as Date | undefined,
    travelers: '1',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
    packageId: ''
  });

  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [doneRef, setDoneRef] = useState('');
  const [searchParams] = useSearchParams();

  // tour packages come from the API; ?package=<slug> pre-selects one (from the package page)
  useEffect(() => {
    api.get('/packages').then((res) => {
      const list: TourPackage[] = res.data.data || [];
      setPackages(list);
      const wanted = searchParams.get('package');
      const pkg = list.find((p) => p.slug === wanted || p._id === wanted);
      if (pkg) {
        setFormData((prev) => ({ ...prev, travelType: 'tour-package', packageId: pkg._id, destination: pkg.destination }));
      }
    }).catch(() => setPackages([]));
  }, [searchParams]);

  const selectedPackage = useMemo(() => packages.find((p) => p._id === formData.packageId), [packages, formData.packageId]);
  const travelTypeLabels: Record<string, string> = {
    'tour-package': 'Tour Package', 'flight-only': 'Flight Only', 'hotel-only': 'Hotel Only', custom: 'Custom Package',
  };
  const otherDestinations = ['Asmara, Eritrea', 'Massawa & Dahlak Islands, Eritrea', 'Custom Destination'];
  const destinationValue = formData.packageId ? `pkg:${formData.packageId}` : formData.destination;

  const onDestinationChange = (value: string) => {
    if (!value) return; // Radix Select can report "" while its options are still loading
    if (value.startsWith('pkg:')) {
      const pkg = packages.find((p) => p._id === value.slice(4));
      setFormData((prev) => ({ ...prev, packageId: pkg?._id || '', destination: pkg?.destination || '' }));
    } else {
      setFormData((prev) => ({ ...prev, packageId: '', destination: value }));
    }
  };

  const stepError = (): string => {
    if (step === 1) {
      if (!formData.destination) return 'Please choose a destination or tour package.';
      if (!formData.departureDate) return 'Please choose a departure date.';
      if (formData.returnDate && formData.returnDate < formData.departureDate) return 'The return date must be after the departure date.';
    }
    if (step === 2) {
      if (!formData.firstName.trim() || !formData.lastName.trim()) return 'Please enter your first and last name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)) return 'Please enter a valid email address.';
      if (!/^[+()\d\s-]{6,20}$/.test(formData.phone)) return 'Please enter a valid phone number.';
    }
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const problem = stepError();
    setError(problem);
    if (problem) return;
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post('/bookings', {
        ...formData,
        travelers: Number(formData.travelers),
        departureDate: formData.departureDate ? format(formData.departureDate, 'yyyy-MM-dd') : undefined,
        returnDate: formData.returnDate ? format(formData.returnDate, 'yyyy-MM-dd') : undefined,
        packageId: formData.packageId || undefined,
      });
      setDoneRef(String(res.data.data._id).slice(-6).toUpperCase());
    } catch (err) {
      setError(apiError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Book Your Journey</h1>
          <p className="text-muted-foreground">
            Let us help you plan the perfect travel experience
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((stepNumber) => (
              <React.Fragment key={stepNumber}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= stepNumber 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {step > stepNumber ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    stepNumber
                  )}
                </div>
                {stepNumber < 3 && (
                  <div className={`w-12 h-0.5 ${
                    step > stepNumber ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {step === 1 && (
                    <>
                      <MapPin className="h-5 w-5" />
                      Travel Details
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <Users className="h-5 w-5" />
                      Personal Information
                    </>
                  )}
                  {step === 3 && (
                    <>
                      <CreditCard className="h-5 w-5" />
                      Review & Confirm
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                {doneRef ? (
                  <div className="text-center py-8 space-y-4" role="status">
                    <CheckCircle className="h-14 w-14 text-green-600 mx-auto" />
                    <h2 className="text-2xl font-semibold">Request received!</h2>
                    <p className="text-muted-foreground">
                      Thank you, {formData.firstName}. Your reference is <strong>#{doneRef}</strong>.<br />
                      Our travel experts will contact you at {formData.email} within 24 hours.
                    </p>
                    <Button asChild variant="outline"><Link to="/packages">Browse more tours</Link></Button>
                  </div>
                ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {/* Step 1: Travel Details */}
                  {step === 1 && (
                    <>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="travelType">Travel Type</Label>
                          <Select 
                            value={formData.travelType} 
                            onValueChange={(value) => handleInputChange('travelType', value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select travel type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="tour-package">Tour Package</SelectItem>
                              <SelectItem value="flight-only">Flight Only</SelectItem>
                              <SelectItem value="hotel-only">Hotel Only</SelectItem>
                              <SelectItem value="custom">Custom Package</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="destination">Destination</Label>
                          <Select 
                            value={destinationValue} 
                            onValueChange={onDestinationChange}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select destination" />
                            </SelectTrigger>
                            <SelectContent>
                              {packages.map((pkg) => (
                                <SelectItem key={pkg._id} value={`pkg:${pkg._id}`}>
                                  {pkg.title}
                                </SelectItem>
                              ))}
                              {otherDestinations.map((dest) => (
                                <SelectItem key={dest} value={dest}>
                                  {dest}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label>Departure Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full justify-start text-left font-normal"
                              >
                                <CalendarDays className="mr-2 h-4 w-4" />
                                {formData.departureDate ? (
                                  format(formData.departureDate, "PPP")
                                ) : (
                                  <span>Pick a date</span>
                                )}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={formData.departureDate}
                                onSelect={(date) => handleInputChange('departureDate', date)}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </div>

                        <div>
                          <Label>Return Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full justify-start text-left font-normal"
                              >
                                <CalendarDays className="mr-2 h-4 w-4" />
                                {formData.returnDate ? (
                                  format(formData.returnDate, "PPP")
                                ) : (
                                  <span>Pick a date</span>
                                )}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={formData.returnDate}
                                onSelect={(date) => handleInputChange('returnDate', date)}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="travelers">Number of Travelers</Label>
                        <Select 
                          value={formData.travelers} 
                          onValueChange={(value) => handleInputChange('travelers', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} {num === 1 ? 'Traveler' : 'Travelers'}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}

                  {/* Step 2: Personal Information */}
                  {step === 2 && (
                    <>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
                        <Textarea
                          id="specialRequests"
                          value={formData.specialRequests}
                          onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                          placeholder="Any special dietary requirements, accessibility needs, or preferences..."
                          rows={4}
                        />
                      </div>
                    </>
                  )}

                  {/* Step 3: Review & Confirm */}
                  {step === 3 && (
                    <div className="space-y-6">
                      <div className="bg-accent/50 rounded-lg p-4">
                        <h3 className="font-medium mb-4">Booking Summary</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Travel Type:</span>
                            <span className="font-medium">{travelTypeLabels[formData.travelType] || 'Not selected'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Destination:</span>
                            <span className="font-medium">{formData.destination}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Departure:</span>
                            <span className="font-medium">
                              {formData.departureDate ? format(formData.departureDate, "PPP") : 'Not selected'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Return:</span>
                            <span className="font-medium">
                              {formData.returnDate ? format(formData.returnDate, "PPP") : 'Not selected'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Travelers:</span>
                            <span className="font-medium">{formData.travelers}</span>
                          </div>
                          {selectedPackage && (
                            <>
                              <div className="flex justify-between">
                                <span>Package:</span>
                                <span className="font-medium">{selectedPackage.title}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Estimated total:</span>
                                <span className="font-medium">
                                  ${(selectedPackage.price * Number(formData.travelers || 1)).toLocaleString()}
                                </span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="bg-accent/50 rounded-lg p-4">
                        <h3 className="font-medium mb-4">Contact Information</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Name:</span>
                            <span className="font-medium">{formData.firstName} {formData.lastName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Email:</span>
                            <span className="font-medium">{formData.email}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Phone:</span>
                            <span className="font-medium">{formData.phone}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
                        <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-medium text-blue-900 mb-1">Next Steps</p>
                          <p className="text-blue-700">
                            After submitting this request, our travel experts will contact you within 24 hours 
                            to discuss your itinerary, provide a detailed quote, and assist with booking.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                      <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="flex justify-between pt-4">
                    {step > 1 && (
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => { setError(''); setStep(step - 1); }}
                      >
                        Previous
                      </Button>
                    )}
                    <Button 
                      type="submit" 
                      className={step === 1 ? 'ml-auto' : ''}
                      disabled={submitting}
                    >
                      {step === 3 ? (submitting ? 'Sending…' : 'Submit Request') : 'Continue'}
                    </Button>
                  </div>
                </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Need Help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium">Call Us</p>
                  <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                </div>
                <div>
                  <p className="font-medium">Email Us</p>
                  <p className="text-sm text-muted-foreground">booking@eritour.com</p>
                </div>
                <div>
                  <p className="font-medium">Office Hours</p>
                  <p className="text-sm text-muted-foreground">
                    Mon-Fri: 9:00 AM - 6:00 PM<br />
                    Sat: 10:00 AM - 4:00 PM
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Security & Trust */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Secure Booking
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">SSL Encrypted</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Secure Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Best Price Guarantee</span>
                </div>
              </CardContent>
            </Card>

            {/* Popular Packages */}
            <Card>
              <CardHeader>
                <CardTitle>Popular Right Now</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {packages.slice(0, 3).map((pkg) => (
                  <Link key={pkg._id} to={`/packages/${pkg.slug}`} className="block text-sm hover:text-primary">
                    <p className="font-medium">{pkg.title}</p>
                    <p className="text-muted-foreground">From ${pkg.price.toLocaleString()}</p>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}