"use client";

import { useState } from "react";
import WelcomeIntro from "@/components/WelcomeIntro";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeTicker from "@/components/MarqueeTicker";
import About from "@/components/About";
import Services from "@/components/Services";
import Differentiators from "@/components/Differentiators";
import CoreFocus from "@/components/CoreFocus";
import ConnectCTA from "@/components/ConnectCTA";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ContactModal from "@/components/ContactModal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  return (
    <main>
      <WelcomeIntro />
      <ScrollProgressBar />
      <Navbar onOpenModal={handleOpenModal} />
      <Hero onOpenModal={handleOpenModal} />
      <MarqueeTicker />
      <About />
      <Services />
      <Differentiators />
      <CoreFocus />
      <ConnectCTA onOpenModal={handleOpenModal} />
      <Contacts />
      <Footer />
      <WhatsAppFloat onOpenModal={handleOpenModal} />
      <ContactModal isOpen={modalOpen} onClose={handleCloseModal} />
    </main>
  );
}
