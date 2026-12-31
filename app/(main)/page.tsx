import { Anton } from "next/font/google";
import { PortfolioHome } from "@/components/portfolio/home";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-sleeve", display: "swap" });

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return <PortfolioHome fontClass={display.variable} />;
}
