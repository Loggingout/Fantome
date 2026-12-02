
import { Helmet } from "react-helmet-async";

import Navbar from "../../../components/header/Navbar";
import Footer from "../../../components/footer/Footer";

import EntertainmentHero from "../components/company/entertainment/EntertainmentHero";
import EntertainmentIntroduction from "../components/company/entertainment/EntertainmentIntroduction";
import EntertainmentAudience from "../components/company/entertainment/EntertainmentAudience";
import EntertainmentWhy from "../components/company/entertainment/EntertainmentWhy";
import EntertainmentApproach from "../components/company/entertainment/EntertainmentApproach";
import EntertainmentDevelopment from "../components/company/entertainment/EntertainmentDevelopment";
import EntertainmentFuture from "../components/company/entertainment/EntertainmentFuture";
import EntertainmentCTA from "../components/company/entertainment/EntertainmentCTA";

export default function EntertainmentPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Helmet>
        <title>Entertainment | Fantome Technologies</title>

        <meta
          name="description"
          content="Discover Fantome Technologies' vision for entertainment technology, digital experiences, creativity, and an internationally oriented entertainment ecosystem."
        />

        <meta name="robots" content="index, follow" />

        <meta
          property="og:title"
          content="Entertainment | Fantome Technologies"
        />

        <meta
          property="og:description"
          content="Explore Fantome Technologies' approach to entertainment technology, creativity, and building better digital experiences."
        />

        <meta property="og:type" content="website" />

        <meta
          property="og:url"
          content="https://fantometechnologies.com/entertainment"
        />

        <meta
          property="og:image"
          content="https://fantometechnologies.com/new-logo.png"
        />

        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="Entertainment | Fantome Technologies"
        />

        <meta
          name="twitter:description"
          content="Explore Fantome Technologies' vision for entertainment technology and digital experiences."
        />

        <meta
          name="twitter:image"
          content="https://fantometechnologies.com/new-logo.png"
        />

        <link
          rel="canonical"
          href="https://fantometechnologies.com/entertainment"
        />
      </Helmet>

      <Navbar />

      <main>
        <EntertainmentHero />
        <EntertainmentIntroduction />
        <EntertainmentAudience />
        <EntertainmentWhy />
        <EntertainmentApproach />
        <EntertainmentDevelopment />
        <EntertainmentFuture />
        <EntertainmentCTA />
      </main>

      <Footer />
    </div>
  );
}
