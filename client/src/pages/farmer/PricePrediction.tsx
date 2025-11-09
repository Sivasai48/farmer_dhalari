import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { IndianRupee, TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";

interface PriceResult {
  crop: string;
  weight: number;
  pricePerKg: number;
  totalAmount: number;
  priceRange: { min: number; max: number };
}

export default function PricePrediction() {
  const [cropName, setCropName] = useState("");
  const [weight, setWeight] = useState("");
  const [month, setMonth] = useState("");
  const [district, setDistrict] = useState("");
  const [grade, setGrade] = useState("");
  const [isOrganic, setIsOrganic] = useState(false);
  const [result, setResult] = useState<PriceResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock price calculation
    setTimeout(() => {
      const basePrice = Math.random() * 20 + 15;
      const organicMultiplier = isOrganic ? 1.3 : 1;
      const pricePerKg = basePrice * organicMultiplier;
      
      const mockResult: PriceResult = {
        crop: cropName,
        weight: parseFloat(weight),
        pricePerKg: pricePerKg,
        totalAmount: pricePerKg * parseFloat(weight),
        priceRange: {
          min: pricePerKg * 0.85,
          max: pricePerKg * 1.15
        }
      };
      setResult(mockResult);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Price Prediction</h1>
        <p className="text-muted-foreground">Get estimated prices for your crops based on market trends</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cropName">Crop Name *</Label>
              <Input
                id="cropName"
                placeholder="e.g., Rice, Wheat, Cotton"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                required
                data-testid="input-crop-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight">Weight (in kg) *</Label>
              <Input
                id="weight"
                type="number"
                step="0.01"
                placeholder="e.g., 500"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
                data-testid="input-weight"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="month">Selling Month *</Label>
              <Select value={month} onValueChange={setMonth} required>
                <SelectTrigger id="month" data-testid="select-month">
                  <SelectValue placeholder="Select month" />
                </SelectTrigger>
                <SelectContent>
                  {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="district">District</Label>
              <Input
                id="district"
                placeholder="e.g., Punjab, Maharashtra"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                data-testid="input-district"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="grade">Quality Grade</Label>
              <Select value={grade} onValueChange={setGrade}>
                <SelectTrigger id="grade" data-testid="select-grade">
                  <SelectValue placeholder="Select grade (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="premium">Premium (A+)</SelectItem>
                  <SelectItem value="standard">Standard (A)</SelectItem>
                  <SelectItem value="basic">Basic (B)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="organic"
                checked={isOrganic}
                onCheckedChange={(checked) => setIsOrganic(checked as boolean)}
                data-testid="checkbox-organic"
              />
              <label
                htmlFor="organic"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Organic Certified
              </label>
            </div>

            <Button type="submit" className="w-full" disabled={loading} data-testid="button-predict-price">
              {loading ? 'Calculating...' : 'Get Price Estimate'}
            </Button>
          </form>
        </Card>

        {result && (
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Price Estimate</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Crop</p>
                    <p className="font-medium" data-testid="text-result-crop">{result.crop}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Quantity</p>
                    <p className="font-medium">{result.weight} kg</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <IndianRupee className="w-5 h-5 text-primary" />
                  <h4 className="font-medium">Estimated Price per kg</h4>
                </div>
                <p className="text-3xl font-bold text-primary" data-testid="text-price-per-kg">₹{result.pricePerKg.toFixed(2)}</p>
              </div>

              <div>
                <h4 className="font-medium mb-2">Total Expected Amount</h4>
                <p className="text-2xl font-bold" data-testid="text-total-amount">₹{result.totalAmount.toFixed(2)}</p>
              </div>

              <div>
                <h4 className="font-medium mb-3">Price Range</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingDown className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Minimum</span>
                    </div>
                    <span className="font-semibold" data-testid="text-min-price">₹{result.priceRange.min.toFixed(2)}/kg</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      <span className="text-sm">Maximum</span>
                    </div>
                    <span className="font-semibold" data-testid="text-max-price">₹{result.priceRange.max.toFixed(2)}/kg</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {!result && (
          <Card className="p-6 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <IndianRupee className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p>Fill in the form to get price estimates</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
