
import AdvertisementHero from "../../../../../components/advertisement/AdvertisementHero";
import AdvertisementReach from "../../../../../components/advertisement/AdvertisementReach";
import AdvertisementInquiry from "../../../../../components/advertisement/AdvertisementInquiry";
import { motion } from "framer-motion";
import Navbar from "../../../../../components/header/Navbar";
import Footer from "../../../../../components/footer/Footer";

const AdvertisementPage = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-neutral-950 text-white">
      <Navbar />
      <AdvertisementHero />
      <AdvertisementReach />
      <AdvertisementInquiry />
      <Footer />
    </main>
  );
};

export default AdvertisementPage;
