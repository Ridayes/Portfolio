import type { Metadata } from "next";

import { PortfolioPage } from "@/components/desktop/portfolio-page";

const title = "YouTube Intro Editor & Motion Designer";
const description =
  "YouTube intro edits, video editing and motion graphics by Hridayesh Neupane (Softcore). Custom intros that make your channel instantly recognisable.";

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
