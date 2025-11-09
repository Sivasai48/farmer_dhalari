import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MapPin, IndianRupee, Search } from "lucide-react";
import { useState } from "react";

// Mock data - todo: remove mock functionality
const mockDhalaris = [
  {
    id: 1,
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    email: "rajesh@example.com",
    area: "Punjab",
    crops: ["Wheat", "Rice"],
    priceRange: "₹18-25/kg",
    accepting: true
  },
  {
    id: 2,
    name: "Sunita Traders",
    phone: "+91 98123 45678",
    email: "sunita.traders@example.com",
    area: "Maharashtra",
    crops: ["Cotton", "Soybean"],
    priceRange: "₹30-42/kg",
    accepting: true
  },
  {
    id: 3,
    name: "Amit Singh",
    phone: "+91 99887 76655",
    email: "amit.singh@example.com",
    area: "Uttar Pradesh",
    crops: ["Sugarcane", "Wheat"],
    priceRange: "₹15-20/kg",
    accepting: false
  },
  {
    id: 4,
    name: "Green Valley Exports",
    phone: "+91 97654 32109",
    email: "greenvalley@example.com",
    area: "Gujarat",
    crops: ["Cotton", "Groundnut"],
    priceRange: "₹28-35/kg",
    accepting: true
  }
];

export default function DhalariInfo() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cropFilter, setCropFilter] = useState("all");
  const [areaFilter, setAreaFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredDhalaris = mockDhalaris.filter(dhalari => {
    const matchesSearch = dhalari.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          dhalari.area.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCrop = cropFilter === "all" || dhalari.crops.some(c => c.toLowerCase() === cropFilter.toLowerCase());
    const matchesArea = areaFilter === "all" || dhalari.area.toLowerCase() === areaFilter.toLowerCase();
    const matchesStatus = statusFilter === "all" || 
                          (statusFilter === "accepting" && dhalari.accepting) ||
                          (statusFilter === "not-accepting" && !dhalari.accepting);
    
    return matchesSearch && matchesCrop && matchesArea && matchesStatus;
  });

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Dhalari Information</h1>
        <p className="text-muted-foreground">Find and connect with trusted brokers in your area</p>
      </div>

      <Card className="p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or area..."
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

          <Select value={areaFilter} onValueChange={setAreaFilter}>
            <SelectTrigger data-testid="select-area-filter">
              <SelectValue placeholder="Filter by area" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Areas</SelectItem>
              <SelectItem value="punjab">Punjab</SelectItem>
              <SelectItem value="maharashtra">Maharashtra</SelectItem>
              <SelectItem value="uttar pradesh">Uttar Pradesh</SelectItem>
              <SelectItem value="gujarat">Gujarat</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger data-testid="select-status-filter">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="accepting">Accepting</SelectItem>
              <SelectItem value="not-accepting">Not Accepting</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <div className="grid gap-4">
        {filteredDhalaris.map(dhalari => (
          <Card key={dhalari.id} className="p-6 hover-elevate" data-testid={`card-dhalari-${dhalari.id}`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold" data-testid={`text-name-${dhalari.id}`}>{dhalari.name}</h3>
                  <Badge variant={dhalari.accepting ? "default" : "secondary"} data-testid={`badge-status-${dhalari.id}`}>
                    {dhalari.accepting ? "Accepting" : "Not Accepting"}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    <span>{dhalari.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <span>{dhalari.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{dhalari.area}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <IndianRupee className="w-4 h-4" />
                    <span>{dhalari.priceRange}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Crops:</span>
                    <div className="flex gap-1">
                      {dhalari.crops.map(crop => (
                        <Badge key={crop} variant="outline">{crop}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" data-testid={`button-contact-${dhalari.id}`}>
                  Contact
                </Button>
              </div>
            </div>
          </Card>
        ))}

        {filteredDhalaris.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No Dhalaris found matching your filters</p>
          </Card>
        )}
      </div>
    </div>
  );
}
