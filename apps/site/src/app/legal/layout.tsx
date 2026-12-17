import { BrandBanner } from "@/components/BrandBanner";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BrandBanner />
      {children}
    </>
  );
}
