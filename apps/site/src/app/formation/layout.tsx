import { BrandBanner } from "@/components/BrandBanner";

export default function FormationLayout({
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
