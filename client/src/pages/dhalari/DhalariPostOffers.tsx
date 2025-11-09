import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function DhalariPostOffers() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    area: "",
    accepting: "yes",
    expectedPrice: "",
    maxQuantity: "",
    description: "",
    pickupAvailable: false,
    licenseId: ""
  });
  const [selectedCrops, setSelectedCrops] = useState<string[]>([]);

  const availableCrops = ["Wheat", "Rice", "Cotton", "Soybean", "Sugarcane", "Groundnut", "Maize"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Post submitted:', { ...formData, targetCrops: selectedCrops });
    
    toast({
      title: "Offer Posted Successfully!",
      description: "Your offer is now visible to all farmers. You'll receive contact requests from interested farmers.",
    });

    // Reset form
    setFormData({
      name: "",
      phone: "",
      email: "",
      area: "",
      accepting: "yes",
      expectedPrice: "",
      maxQuantity: "",
      description: "",
      pickupAvailable: false,
      licenseId: ""
    });
    setSelectedCrops([]);
  };

  const toggleCrop = (crop: string) => {
    setSelectedCrops(prev =>
      prev.includes(crop) ? prev.filter(c => c !== crop) : [...prev, crop]
    );
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Post Your Offers</h1>
        <p className="text-muted-foreground">Share your requirements and connect with farmers</p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Business Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                data-testid="input-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Contact Phone *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                data-testid="input-phone"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                data-testid="input-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="area">Operating Area *</Label>
              <Input
                id="area"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                required
                data-testid="input-area"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="accepting">Accepting New Farmers? *</Label>
            <Select value={formData.accepting} onValueChange={(value) => setFormData({ ...formData, accepting: value })} required>
              <SelectTrigger id="accepting" data-testid="select-accepting">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes - Accepting New Connections</SelectItem>
                <SelectItem value="no">No - Currently Not Accepting</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Target Crops *</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
              {availableCrops.map(crop => (
                <div key={crop} className="flex items-center space-x-2">
                  <Checkbox
                    id={`crop-${crop}`}
                    checked={selectedCrops.includes(crop)}
                    onCheckedChange={() => toggleCrop(crop)}
                    data-testid={`checkbox-${crop.toLowerCase()}`}
                  />
                  <label
                    htmlFor={`crop-${crop}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {crop}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expectedPrice">Expected Price per kg (₹)</Label>
              <Input
                id="expectedPrice"
                type="number"
                step="0.01"
                value={formData.expectedPrice}
                onChange={(e) => setFormData({ ...formData, expectedPrice: e.target.value })}
                data-testid="input-expected-price"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxQuantity">Maximum Quantity (kg)</Label>
              <Input
                id="maxQuantity"
                type="number"
                value={formData.maxQuantity}
                onChange={(e) => setFormData({ ...formData, maxQuantity: e.target.value })}
                data-testid="input-max-quantity"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Additional Details</Label>
            <Textarea
              id="description"
              placeholder="Share any additional requirements or terms..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="min-h-24"
              data-testid="textarea-description"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="pickupAvailable"
              checked={formData.pickupAvailable}
              onCheckedChange={(checked) => setFormData({ ...formData, pickupAvailable: checked as boolean })}
              data-testid="checkbox-pickup"
            />
            <label
              htmlFor="pickupAvailable"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Pickup available from farmer's location
            </label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="licenseId">License ID (Optional)</Label>
            <Input
              id="licenseId"
              value={formData.licenseId}
              onChange={(e) => setFormData({ ...formData, licenseId: e.target.value })}
              data-testid="input-license"
            />
          </div>

          <Button type="submit" className="w-full" size="lg" data-testid="button-submit">
            Post Offer
          </Button>
        </form>
      </Card>
    </div>
  );
}
