
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ServicesPage = () => {
  const servicesRef = useRef(null);
  const services = [
    {
      name: "Leak Detection & Repair",
      description:
        "Using advanced technology, we can find and fix leaks quickly and efficiently, saving you water and money.",
    },
    {
      name: "Drain Unblocking",
      description:
        "We clear blocked drains of all sizes, from simple kitchen sink blockages to major sewer line issues.",
    },
    {
      name: "Water Meters & Water Systems",
      description:
        "We install, repair, and maintain water meters and complete water systems for residential and commercial properties.",
    },
    {
      name: "Geyser Installation",
      description:
        "We supply and install all types of geysers, ensuring you have hot water when you need it.",
    },
    {
      name: "Bathroom & Kitchen Renovation",
      description:
        "From simple fixture replacements to complete renovations, we can help you create the bathroom or kitchen of your dreams.",
    },
    {
      name: "Plumbing Certificate of Compliance (COC)",
      description:
        "We are qualified to issue Plumbing Certificates of Compliance (COC) for the sale of your property.",
    },
  ];

  useEffect(() => {
    const el = servicesRef.current;
    gsap.fromTo(
      (el as any).children,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none none",
        },
        immediateRender: false,
      }
    );
  }, []);

  return (
    <div className="bg-white">
      <div className="container mx-auto py-20">
        <h1 className="text-4xl font-bold font-serif text-center mb-12">
          Our Services
        </h1>
        <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-light p-8 rounded-lg shadow-md">
              <CheckCircle className="text-[#f59e0b] mb-4" size={40} />
              <h2 className="text-2xl font-bold font-serif mb-4">
                {service.name}
              </h2>
              <p className="opacity-80">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
