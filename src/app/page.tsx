import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Advantages from "@/components/Advantages";
import Contact from "@/components/Contact";
import Footer, { WhatsAppButton } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Advantages />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
