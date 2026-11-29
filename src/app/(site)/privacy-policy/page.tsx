import { LegalDoc, legalMetadata } from "@/components/layout/LegalDoc";

export const metadata = legalMetadata("privacy-policy");

export default function Page() {
  return <LegalDoc id="privacy-policy" />;
}
