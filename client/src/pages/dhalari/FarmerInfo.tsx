import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, IndianRupee, Calendar, Package, Search } from "lucide-react";
import { useState } from "react";

// Mock data - todo: remove mock functionality
const mockFarmerRequests = [
  {
    id: 1,
    name: "Vijay Patel",
    phone: "+91 98765 43210",
    area: "Gujarat",
    crop: "Cotton",
    quantity: 500,
    expectedPrice: 32,
    harvestMonth: "October",
    pickupOption: "broker-pickup",
    paymentPreference: "cash"
  },
  {
    id: 2,
    name: "Ramesh Singh",
    phone: "+91 97654 32109",
    area: "Punjab",
    crop: "Wheat",
    quantity: 1000,
    expectedPrice: 22,
    harvestMonth: "April",
    pickupOption: "farmer-delivery",
    paymentPreference: "upi"
  },
  {
    id: 3,
    name: "Lakshmi Devi",
    phone: "+91 96543 21098",
    area: "Maharashtra",
    crop: "Soybean",
    quantity: 750,
    expectedPrice: 38,
    harvestMonth: "September",
    pickupOption: "broker-pickup",
    paymentPreference: "upi"
  }
];

export default function FarmerInfo() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cropFilter, setCropFilter] = useState("all");
  const [monthFilter, setMonthFilter] = useState("all");

  const filteredRequests = mockFarmerRequests.filter(request => {
    const matchesSearch = request.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          request.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          request.crop.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCrop = cropFilter === "all" || request.crop.toLowerCase() === cropFilter.toLowerCase();
    const matchesMonth = monthFilter === "all" || request.harvestMonth.toLowerCase() === monthFilter.toLowerCase();
    
    return matchesSearch && matchesCrop && matchesMonth;
  });

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Farmer Requests</h1>
        <p className="text-muted-foreground">View and respond to farmer contact submissions</p>
      </div>

      <Card className="p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, area, or crop..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
              data-testid="input-search"
            />
          </div>

          <Select value={cropFilter} onValueChange={setCropFilter}>
            <SelectTrigger data-testid="select-crop-filter">
              <SelectValue placeholder="Filter by crop" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Crops</SelectItem>
              <SelectItem value="wheat">Wheat</SelectItem>
              <SelectItem value="rice">Rice</SelectItem>
              <SelectItem value="cotton">Cotton</SelectItem>
              <SelectItem value="soybean">Soybean</SelectItem>
            </SelectContent>
          </Select>

          <Select value={monthFilter} onValueChange={setMonthFilter}>
            <SelectTrigger data-testid="select-month-filter">
              <SelectValue placeholder="Filter by month" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Months</SelectItem>
              {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => (
                <SelectItem key={m} value={m.toLowerCase()}>{m}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      <div className="grid gap-4">
        {filteredRequests.map(request => (
          <Card key={request.id} className="p-6 hover-elevate" data-testid={`card-farmer-${request.id}`}>
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold mb-1" data-testid={`text-name-${request.id}`}>{request.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    <span>{request.phone}</span>
                  </div>
                </div>
                <Button data-testid={`button-contact-${request.id}`}>
                  Contact Farmer
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{request.area}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Crop</p>
                  <Badge variant="outline">{request.crop}</Badge>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Quantity</p>
                  <div className="flex items-center gap-1">
                    <Package className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{request.quantity} kg</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Expected Price</p>
                  <div className="flex items-center gap-1">
                    <IndianRupee className="w-4 h-4 text-primary" />
                    <span className="font-semibold text-primary">{request.expectedPrice}/kg</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Harvest Month</p>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{request.harvestMonth}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Pickup</p>
                  <Badge variant="secondary">
                    {request.pickupOption === "broker-pickup" ? "Broker Pickup" : "Farmer Delivery"}
                  </Badge>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Payment</p>
                  <Badge variant="secondary">
                    {request.paymentPreference.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        ))}

        {filteredRequests.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No farmer requests found matching your filters</p>
          </Card>
        )}
      </div>
    </div>
  );
}
