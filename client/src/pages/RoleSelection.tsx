import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sprout, Handshake } from "lucide-react";
import { useLocation } from "wouter";

export default function RoleSelection() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sprout className="w-12 h-12 text-primary" />
            <h1 className="text-4xl font-bold">Farmer-Dhalari Network</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Connecting farmers with trusted brokers for better prices and streamlined agricultural trading
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-8 hover-elevate cursor-pointer" onClick={() => setLocation('/farmer/login')} data-testid="card-farmer">
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center">
                <Sprout className="w-16 h-16 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-2">I'm a Farmer</h2>
                <p className="text-muted-foreground mb-6">
                  Get crop predictions, find the best prices, and connect with trusted brokers for your harvest
                </p>
              </div>
              <Button size="lg" className="w-full" data-testid="button-farmer">
                Continue as Farmer
              </Button>
            </div>
          </Card>

          <Card className="p-8 hover-elevate cursor-pointer" onClick={() => setLocation('/dhalari/login')} data-testid="card-dhalari">
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center">
                <Handshake className="w-16 h-16 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-2">I'm a Dhalari (Broker)</h2>
                <p className="text-muted-foreground mb-6">
                  Post your requirements, connect with farmers, and expand your agricultural trading network
                </p>
              </div>
              <Button size="lg" className="w-full" data-testid="button-dhalari">
                Continue as Dhalari
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
