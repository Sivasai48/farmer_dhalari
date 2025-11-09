import { X, Copy, Check } from "lucide-react";
import { useState } from "react";

interface OtpBannerProps {
  otp: string;
  onDismiss: () => void;
}

export function OtpBanner({ otp, onDismiss }: OtpBannerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(otp);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-primary text-primary-foreground px-6 py-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4 flex-1">
        <span className="font-medium">Your OTP:</span>
        <span className="text-2xl font-bold tracking-widest" data-testid="text-otp">{otp}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3 py-1 rounded-lg bg-primary-foreground/10 hover-elevate active-elevate-2"
          data-testid="button-copy-otp"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span className="text-sm">{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
      <button
        onClick={onDismiss}
        className="p-1 rounded-lg hover-elevate active-elevate-2"
        data-testid="button-dismiss-otp"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
}
