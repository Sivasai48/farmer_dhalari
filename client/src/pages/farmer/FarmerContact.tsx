import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Upload } from "lucide-react";
import { useState } from "react";

export default function FarmerContact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    area: "",
    cropName: "",
    quantity: "",
    expectedPrice: "",
    harvestMonth: "",
    description: "",
    pickupOption: "broker-pickup",
    paymentPreference: "cash"
  });
  const [images, setImages] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    toast({
      title: "Request Submitted!",
      description: "Your contact request has been sent to Dhalaris. They will reach out to you soon.",
    });

    // Reset form
    setFormData({
      name: "",
      phone: "",
      area: "",
      cropName: "",
      quantity: "",
      expectedPrice: "",
      harvestMonth: "",
      description: "",
      pickupOption: "broker-pickup",
      paymentPreference: "cash"
    });
    setImages([]);
  };

  const handleImageUpload = () => {
    // Mock image upload - todo: remove mock functionality
    const mockImageUrl = `https://via.placeholder.com/150?text=Crop${images.length + 1}`;
    setImages([...images, mockImageUrl]);
    console.log('Image uploaded:', mockImageUrl);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Contact & Help</h1>
        <p className="text-muted-foreground">Submit your crop details to connect with Dhalaris</p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                data-testid="input-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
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

          <div className="space-y-2">
            <Label htmlFor="area">Area (Village/District) *</Label>
            <Input
              id="area"
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              required
              data-testid="input-area"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cropName">Crop Name *</Label>
              <Input
                id="cropName"
                value={formData.cropName}
                onChange={(e) => setFormData({ ...formData, cropName: e.target.value })}
                required
                data-testid="input-crop-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity (in kg) *</Label>
              <Input
                id="quantity"
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
                data-testid="input-quantity"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expectedPrice">Expected Price per kg (₹) *</Label>
              <Input
                id="expectedPrice"
                type="number"
                step="0.01"
                value={formData.expectedPrice}
                onChange={(e) => setFormData({ ...formData, expectedPrice: e.target.value })}
                required
                data-testid="input-expected-price"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="harvestMonth">Harvest Month *</Label>
              <Select value={formData.harvestMonth} onValueChange={(value) => setFormData({ ...formData, harvestMonth: value })} required>
                <SelectTrigger id="harvestMonth" data-testid="select-harvest-month">
                  <SelectValue placeholder="Select month" />
                </SelectTrigger>
                <SelectContent>
                  {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Crop Description</Label>
            <Textarea
              id="description"
              placeholder="Describe your crop quality, variety, etc."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="min-h-24"
              data-testid="textarea-description"
            />
          </div>

          <div className="space-y-2">
            <Label>Pickup Option *</Label>
            <RadioGroup value={formData.pickupOption} onValueChange={(value) => setFormData({ ...formData, pickupOption: value })}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="farmer-delivery" id="farmer-delivery" data-testid="radio-farmer-delivery" />
                <Label htmlFor="farmer-delivery" className="font-normal cursor-pointer">I will deliver to the broker</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="broker-pickup" id="broker-pickup" data-testid="radio-broker-pickup" />
                <Label htmlFor="broker-pickup" className="font-normal cursor-pointer">Broker should pick up from my location</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label>Payment Preference *</Label>
            <RadioGroup value={formData.paymentPreference} onValueChange={(value) => setFormData({ ...formData, paymentPreference: value })}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="cash" id="cash" data-testid="radio-cash" />
                <Label htmlFor="cash" className="font-normal cursor-pointer">Cash</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="upi" id="upi" data-testid="radio-upi" />
                <Label htmlFor="upi" className="font-normal cursor-pointer">UPI/Bank Transfer</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label>Crop Images (Optional)</Label>
            <div className="space-y-4">
              <Button type="button" variant="outline" onClick={handleImageUpload} data-testid="button-upload-image">
                <Upload className="w-4 h-4 mr-2" />
                Upload Image
              </Button>
              
              {images.length > 0 && (
                <div className="grid grid-cols-3 gap-4">
                  {images.map((img, idx) => (
                    <div key={idx} className="aspect-square rounded-lg bg-accent overflow-hidden">
                      <img src={img} alt={`Crop ${idx + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg" data-testid="button-submit">
            Submit Contact Request
          </Button>
        </form>
      </Card>
    </div>
  );
}
