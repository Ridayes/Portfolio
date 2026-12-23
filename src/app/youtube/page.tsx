import type { Metadata } from "next";

import { PortfolioPage } from "@/components/desktop/portfolio-page";

const title = "Long-form Video Editor & Motion Designer";
const description =
  "Long-form YouTube video editing, intros and motion graphics by Hridayesh Neupane (Softcore). Edits that keep viewers watching, with visuals that make your channel recognisable.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/youtube" },
  openGraph: { url: "/youtube", title, description },
  twitter: { title, description },
};

/** The pitch page for YouTubers: video work up front, everything else under "Others". */
export default function YouTubePage() {
  return <PortfolioPage layout="youtube" />;
}
