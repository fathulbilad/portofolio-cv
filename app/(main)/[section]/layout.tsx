import { SiteHeader, SiteFooter } from "@/components/portfolio/shell";

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
