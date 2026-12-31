import { PortfolioNavigation } from "@/components/portfolio/navigation";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PortfolioNavigation>
      <a href="#main-content" className="skip-link">Skip to content</a>
      {children}
    </PortfolioNavigation>
  );
}
