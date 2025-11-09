import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sprout, ArrowLeft, Phone } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { OtpBanner } from "@/components/OtpBanner";

export default function FarmerLogin() {
  const [, setLocation] = useLocation();
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [showOtpBanner, setShowOtpBanner] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const mockOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(mockOtp);
    setOtpSent(true);
    setShowOtpBanner(true);
    console.log('OTP sent:', mockOtp);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === generatedOtp) {
      console.log('OTP verified successfully');
      setLocation('/farmer/crop-prediction');
    } else {
      console.log('Invalid OTP');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {showOtpBanner && <OtpBanner otp={generatedOtp} onDismiss={() => setShowOtpBanner(false)} />}
      
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link href="/">
            <Button variant="ghost" className="mb-6" data-testid="button-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Role Selection
            </Button>
          </Link>

          <Card className="p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Sprout className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl font-bold mb-2">Farmer Login</h1>
              <p className="text-muted-foreground">Enter your mobile number to continue</p>
            </div>

            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="mobile"
                      type="tel"
                      placeholder="Enter 10-digit mobile number"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="pl-10"
                      maxLength={10}
                      required
                      data-testid="input-mobile"
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full" data-testid="button-send-otp">
                  Send OTP
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="otp">Enter OTP</Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                    required
                    data-testid="input-otp"
                  />
                  <p className="text-xs text-muted-foreground">OTP sent to {mobile}</p>
                </div>
                <Button type="submit" className="w-full" data-testid="button-verify-otp">
                  Verify OTP
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full"
                  onClick={() => setOtpSent(false)}
                  data-testid="button-change-number"
                >
                  Change Number
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
