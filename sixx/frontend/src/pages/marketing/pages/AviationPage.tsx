
import { Helmet } from "react-helmet-async";

import Navbar from "../../../components/header/Navbar";
import Footer from "../../../components/footer/Footer";

import AviationHero from "../components/company/aviation/AviationHero";
import AviationIntroduction from "../components/company/aviation/AviationIntroduction";
import AviationAudience from "../components/company/aviation/AviationAudience";
import AviationApproach from "../components/company/aviation/AviationApproach";
import AviationDevelopment from "../components/company/aviation/AviationDevelopment";
import AviationCurrentDevelopment from "../components/company/aviation/AviationCurrentDevelopment";
import AviationFuture from "../components/company/aviation/AviationFuture";
import AviationCTA from "../components/company/aviation/AviationCTA";

export default function AviationPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Helmet>
        <title>Aviation | Fantome Technologies</title>

        <meta
          name="description"
          content="Explore how Fantome Technologies is developing aviation technology and building an ecosystem of products and services for businesses, professionals, consumers, and travelers."
        />

        <meta name="robots" content="index, follow" />

        <meta
          property="og:title"
          content="Aviation | Fantome Technologies"
        />

        <meta
          property="og:description"
          content="Discover Fantome Technologies' approach to aviation technology and purposeful ecosystem development."
        />

        <meta property="og:type" content="website" />

        <meta
          property="og:url"
          content="https://fantometechnologies.com/aviation"
        />

        <meta
          property="og:image"
          content="https://fantometechnologies.com/new-logo.png"
        />

        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="Aviation | Fantome Technologies"
        />

        <meta
          name="twitter:description"
          content="Discover Fantome Technologies' approach to aviation technology and purposeful ecosystem development."
        />

        <meta
          name="twitter:image"
          content="https://fantometechnologies.com/new-logo.png"
        />

        <link
          rel="canonical"
          href="https://fantometechnologies.com/aviation"
        />
      </Helmet>

      <Navbar />

      <main>
        <AviationHero />
        <AviationIntroduction />
        <AviationAudience />
        <AviationApproach />
        <AviationDevelopment />
        <AviationCurrentDevelopment />
        <AviationFuture />
        <AviationCTA />
      </main>

      <Footer />
    </div>
  );
}
