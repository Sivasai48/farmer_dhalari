import { Card } from "@/components/ui/card";
import { Phone, Mail, MessageSquare, FileQuestion } from "lucide-react";

export default function Help() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Help & Support</h1>
        <p className="text-muted-foreground">Get assistance and find answers to common questions</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 hover-elevate">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Phone Support</h3>
              <p className="text-sm text-muted-foreground mb-2">Call us for immediate assistance</p>
              <p className="font-medium">+91 1800-XXX-XXXX</p>
              <p className="text-xs text-muted-foreground">Mon-Sat, 9 AM - 6 PM</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 hover-elevate">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Email Support</h3>
              <p className="text-sm text-muted-foreground mb-2">Send us your queries</p>
              <p className="font-medium">support@fdnetwork.com</p>
              <p className="text-xs text-muted-foreground">We'll respond within 24 hours</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 hover-elevate">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">AI Chatbot</h3>
              <p className="text-sm text-muted-foreground mb-2">Get instant answers to your questions</p>
              <p className="font-medium">Available 24/7</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 hover-elevate">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <FileQuestion className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Help Center</h3>
              <p className="text-sm text-muted-foreground mb-2">Browse our knowledge base</p>
              <p className="font-medium">FAQs & Guides</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="font-medium mb-2">How do I get crop predictions?</h3>
            <p className="text-sm text-muted-foreground">Navigate to the Crop Prediction section, enter your crop details including name, planting month, and optional information like soil type and irrigation. Our system will provide yield predictions and farming recommendations.</p>
          </div>

          <div>
            <h3 className="font-medium mb-2">How accurate are the price estimates?</h3>
            <p className="text-sm text-muted-foreground">Our price predictions are based on market trends, seasonal variations, and quality factors. Actual prices may vary based on local market conditions and real-time demand.</p>
          </div>

          <div>
            <h3 className="font-medium mb-2">How do I connect with Dhalaris (brokers)?</h3>
            <p className="text-sm text-muted-foreground">Visit the Dhalari Info section to browse verified brokers. You can filter by crop type, area, and price range. Use the Contact & Help form to submit your requirements, and interested brokers will reach out to you.</p>
          </div>

          <div>
            <h3 className="font-medium mb-2">Is my information secure?</h3>
            <p className="text-sm text-muted-foreground">Yes, we take data security seriously. All your information is encrypted and stored securely. We never share your contact details without your consent.</p>
          </div>

          <div>
            <h3 className="font-medium mb-2">What payment methods are supported?</h3>
            <p className="text-sm text-muted-foreground">Farmers and Dhalaris can agree on payment terms including cash, UPI, or bank transfers. You can specify your preference when submitting contact requests.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
