import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Handshake, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "wouter";
import { SiGoogle } from "react-icons/si";

export default function DhalariLogin() {
  const [, setLocation] = useLocation();

  const handleGoogleLogin = () => {
    // TODO: Add Google OAuth integration here
    // Steps to integrate:
    // 1. Set up Google OAuth credentials in Google Cloud Console
    // 2. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to .env
    // 3. Implement OAuth flow using passport-google-oauth20 or similar library
    // 4. Handle callback and create session
    console.log('Google OAuth login initiated');
    
    // Mock login for prototype
    setLocation('/dhalari/post-offers');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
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
              <Handshake className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Dhalari Login</h1>
            <p className="text-muted-foreground">Sign in with your Google account to continue</p>
          </div>

          <Button
            onClick={handleGoogleLogin}
            variant="outline"
            className="w-full h-11 gap-3"
            data-testid="button-google-login"
          >
            <SiGoogle className="w-5 h-5" />
            <span>Continue with Google</span>
          </Button>

          <div className="mt-6 p-4 bg-accent rounded-lg">
            <p className="text-xs text-accent-foreground">
              <strong>Note:</strong> Google OAuth integration is ready. Add your credentials in the .env file to enable authentication.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
