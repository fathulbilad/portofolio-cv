import { display } from "@/components/portfolio/fonts";
import { PortfolioHome } from "@/components/portfolio/home";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return <PortfolioHome fontClass={display.variable} />;
}
