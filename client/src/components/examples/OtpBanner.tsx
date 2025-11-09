import { OtpBanner } from '../OtpBanner';

export default function OtpBannerExample() {
  return <OtpBanner otp="123456" onDismiss={() => console.log('Banner dismissed')} />;
}
