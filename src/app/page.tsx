import React from "react";
import Hero from "@/app/components/Home/Hero";
import Introduction from "@/app/components/Home/Introduction";
import ImpactStats from "@/app/components/Home/ImpactStats";
import Services from "@/app/components/Home/Services";
import LMSShowcase from "@/app/components/Home/LMSShowcase";
import Courses from "@/app/components/Home/Courses";
import Companies from "@/app/components/Home/Companies";

import Testimonial from "@/app/components/Home/Testimonial";
import Newsletter from "@/app/components/Home/Newsletter";

import ContactForm from "./components/Contact/Form";
import PartnerCompanies from "./components/Home/Partners";
import Highlights from "./components/Home/Highlights";



export default function Home() {
  return (
    <main>
      <Hero />
      <Introduction />
      <ImpactStats />
      <Services />
      <LMSShowcase />
      <Courses />
      <Highlights />
      <PartnerCompanies />
      {/* <Mentor />    */}
      <Companies />
      <Testimonial />
      {/* <ContactForm /> */}
      {/* <Newsletter /> */}
    </main>
  );
}
