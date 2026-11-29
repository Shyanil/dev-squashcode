import { LegalDoc, legalMetadata } from "@/components/layout/LegalDoc";

export const metadata = legalMetadata("terms-and-conditions");

export default function Page() {
  return <LegalDoc id="terms-and-conditions" />;
}
