import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { 
  Search, 
  Globe, 
  Clock, 
  FileText, 
  Phone, 
  CheckCircle, 
  AlertTriangle,
  X
} from 'lucide-react';

export function VisaInfo() {
  const [searchCountry, setSearchCountry] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');

  const visaInfo = [
    {
      country: "Indonesia (Bali)",
      visaType: "Visa on Arrival",
      duration: "30 days",
      cost: "$35 USD",
      requirements: ["Passport valid for 6+ months", "Return ticket", "Proof of accommodation"],
      processingTime: "On arrival",
      status: "easy"
    },
    {
      country: "France",
      visaType: "Schengen Visa",
      duration: "90 days",
      cost: "$80 USD",
      requirements: ["Passport valid for 3+ months", "Travel insurance", "Bank statements", "Hotel bookings"],
      processingTime: "15-20 days",
      status: "moderate"
    },
    {
      country: "Japan",
      visaType: "Tourist Visa",
      duration: "90 days",
      cost: "$30 USD",
      requirements: ["Passport valid for 6+ months", "Application form", "Photo", "Travel itinerary"],
      processingTime: "5-10 days",
      status: "easy"
    },
    {
      country: "Maldives",
      visaType: "Free Visa",
      duration: "30 days",
      cost: "Free",
      requirements: ["Passport valid for 6+ months", "Return ticket", "Hotel confirmation"],
      processingTime: "On arrival",
      status: "easy"
    },
    {
      country: "Kenya",
      visaType: "eVisa",
      duration: "90 days",
      cost: "$51 USD",
      requirements: ["Passport valid for 6+ months", "Yellow fever certificate", "Travel itinerary"],
      processingTime: "2-7 days",
      status: "moderate"
    },
    {
      country: "Nepal",
      visaType: "Visa on Arrival",
      duration: "30 days",
      cost: "$50 USD",
      requirements: ["Passport valid for 6+ months", "Passport photo", "Visa application form"],
      processingTime: "On arrival",
      status: "easy"
    }
  ];

  const faqs = [
    {
      question: "What is the difference between a visa and a passport?",
      answer: "A passport is a travel document issued by your country that identifies you as a citizen. A visa is permission granted by another country to enter and stay for a specific period."
    },
    {
      question: "How far in advance should I apply for a visa?",
      answer: "Generally, apply 4-6 weeks before travel. Processing times vary by country and visa type. Some countries offer expedited services for urgent travel."
    },
    {
      question: "Can I extend my visa while in the country?",
      answer: "Extension policies vary by country. Some allow extensions while others require you to leave and reapply. Check with local immigration authorities."
    },
    {
      question: "What if my visa application is rejected?",
      answer: "You can usually reapply after addressing the rejection reasons. Some countries offer appeal processes. Contact us for assistance with reapplications."
    },
    {
      question: "Do I need a visa for transit flights?",
      answer: "Transit visa requirements depend on your nationality, destination, and layover duration. Some countries offer visa-free transit for short layovers."
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'difficult': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'easy': return <CheckCircle className="h-4 w-4" />;
      case 'moderate': return <AlertTriangle className="h-4 w-4" />;
      case 'difficult': return <X className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const filteredVisaInfo = visaInfo.filter(info => 
    info.country.toLowerCase().includes(searchCountry.toLowerCase())
  );

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Visa Information & Requirements</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get comprehensive visa information for your travel destinations. We provide 
            up-to-date requirements and can assist with your visa applications.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by country..."
              value={searchCountry}
              onChange={(e) => setSearchCountry(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCountry} onValueChange={setSelectedCountry}>
            <SelectTrigger className="md:w-64">
              <SelectValue placeholder="Filter by difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Countries</SelectItem>
              <SelectItem value="easy">Easy (Visa-free/On arrival)</SelectItem>
              <SelectItem value="moderate">Moderate (Simple application)</SelectItem>
              <SelectItem value="difficult">Difficult (Complex requirements)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Visa Information Cards */}
          <div className="lg:col-span-2">
            <div className="grid gap-6">
              {filteredVisaInfo.map((info, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Globe className="h-5 w-5" />
                          {info.country}
                        </CardTitle>
                      </div>
                      <Badge className={getStatusColor(info.status)}>
                        {getStatusIcon(info.status)}
                        <span className="ml-1 capitalize">{info.status}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <h4 className="font-medium text-sm mb-1">Visa Type</h4>
                        <p className="text-sm text-muted-foreground">{info.visaType}</p>
                      </div>
                      <div>
                        <h4 className="font-medium text-sm mb-1">Duration</h4>
                        <p className="text-sm text-muted-foreground">{info.duration}</p>
                      </div>
                      <div>
                        <h4 className="font-medium text-sm mb-1">Cost</h4>
                        <p className="text-sm text-muted-foreground">{info.cost}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Requirements</h4>
                      <ul className="space-y-1">
                        {info.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          Processing: {info.processingTime}
                        </span>
                      </div>
                      <Button size="sm">Get Assistance</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Visa Assistance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Need Visa Help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Our visa experts can help you with applications, documentation, and expedited processing.
                </p>
                <div className="space-y-2">
                  <Button className="w-full">Contact Visa Expert</Button>
                  <Button variant="outline" className="w-full">Schedule Consultation</Button>
                </div>
                <div className="text-xs text-muted-foreground">
                  <p>📞 Emergency visa support: +1 (555) 987-6543</p>
                  <p>📧 Email: visa@eritour.com</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Visa Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Visa Application Forms
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <Globe className="h-4 w-4 mr-2" />
                  Embassy Contacts
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  Processing Times
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Document Checklist
                </Button>
              </CardContent>
            </Card>

            {/* Important Notice */}
            <Card className="border-yellow-200 bg-yellow-50">
              <CardHeader>
                <CardTitle className="text-yellow-800 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Important Notice
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-yellow-700">
                  Visa requirements can change frequently. Always verify current requirements 
                  with the embassy or consulate before travel. Information is subject to change 
                  without notice.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible>
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}