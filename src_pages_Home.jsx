import React from "react";
import Navbar from "@/components/Esplanade/Navbar";
import Hero from "@/components/Esplanade/Hero";
import About from "@/components/Esplanade/About";
import Amenities from "@/components/Esplanade/Amenities";
import Reservations from "@/components/Esplanade/Reservations";
import ResidentHub from "@/components/Esplanade/ResidentHub";
import Location from "@/components/Esplanade/Location";
import Footer from "@/components/Esplanade/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0A0C10]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Amenities />
        <Reservations />
        <ResidentHub />
        <Location />
      </main>
      <Footer />
    </div>
  );
}