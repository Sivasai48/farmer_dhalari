import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sprout, TrendingUp, AlertTriangle } from "lucide-react";
import { useState } from "react";

interface PredictionResult {
  crop: string;
  month: string;
  predictedYield: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  practices: string[];
}

export default function CropPrediction() {
  const [cropName, setCropName] = useState("");
  const [month, setMonth] = useState("");
  const [soilType, setSoilType] = useState("");
  const [irrigation, setIrrigation] = useState("");
  const [area, setArea] = useState("");
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock prediction logic
    setTimeout(() => {
      const mockResult: PredictionResult = {
        crop: cropName,
        month: month,
        predictedYield: `${(Math.random() * 5 + 3).toFixed(1)} tons/hectare`,
        riskLevel: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)] as 'Low' | 'Medium' | 'High',
        practices: [
          'Use organic fertilizers 2 weeks before sowing',
          'Maintain soil moisture at 60-70% during flowering stage',
          'Apply pesticides only if pest count exceeds threshold',
          'Harvest during dry weather conditions for better quality'
        ]
      };
      setResult(mockResult);
      setLoading(false);
    }, 1500);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-green-600 bg-green-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'High': return 'text-red-600 bg-red-50';
      default: return '';
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Crop Prediction</h1>
        <p className="text-muted-foreground">Get yield predictions and farming recommendations for your crop</p>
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
              <Label htmlFor="month">Planting Month *</Label>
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
              <Label htmlFor="soilType">Soil Type</Label>
              <Select value={soilType} onValueChange={setSoilType}>
                <SelectTrigger id="soilType" data-testid="select-soil">
                  <SelectValue placeholder="Select soil type (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="clay">Clay</SelectItem>
                  <SelectItem value="loam">Loam</SelectItem>
                  <SelectItem value="sandy">Sandy</SelectItem>
                  <SelectItem value="silt">Silt</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="irrigation">Irrigation Type</Label>
              <Select value={irrigation} onValueChange={setIrrigation}>
                <SelectTrigger id="irrigation" data-testid="select-irrigation">
                  <SelectValue placeholder="Select irrigation (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="drip">Drip</SelectItem>
                  <SelectItem value="sprinkler">Sprinkler</SelectItem>
                  <SelectItem value="flood">Flood</SelectItem>
                  <SelectItem value="rainfed">Rainfed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="area">Area (in hectares)</Label>
              <Input
                id="area"
                type="number"
                step="0.1"
                placeholder="e.g., 2.5"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                data-testid="input-area"
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading} data-testid="button-predict">
              {loading ? 'Analyzing...' : 'Get Prediction'}
            </Button>
          </form>
        </Card>

        {result && (
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Prediction Results</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Crop</p>
                    <p className="font-medium" data-testid="text-result-crop">{result.crop}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Month</p>
                    <p className="font-medium">{result.month}</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h4 className="font-medium">Predicted Yield</h4>
                </div>
                <p className="text-2xl font-bold text-primary" data-testid="text-predicted-yield">{result.predictedYield}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-muted-foreground" />
                  <h4 className="font-medium">Risk Level</h4>
                </div>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(result.riskLevel)}`} data-testid="text-risk-level">
                  {result.riskLevel}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sprout className="w-5 h-5 text-primary" />
                  <h4 className="font-medium">Recommended Practices</h4>
                </div>
                <ul className="space-y-2">
                  {result.practices.map((practice, idx) => (
                    <li key={idx} className="text-sm flex gap-2">
                      <span className="text-primary">•</span>
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        )}

        {!result && (
          <Card className="p-6 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <Sprout className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p>Fill in the form to get crop predictions</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
