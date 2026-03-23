
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    gsap.fromTo(
      el,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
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
    <section ref={heroRef} className="bg-[#1a3c6b] text-white">
      <div className="container mx-auto text-center py-20 md:py-32">
        <h1 className="text-4xl md:text-6xl font-bold font-serif max-w-4xl mx-auto">
          Fast, Affordable, and Reliable Plumbing Services in Cape Town
        </h1>
        <p className="text-lg md:text-xl mt-4 opacity-80">
          24/7 Emergency Service. 30+ Years Experience.
        </p>
        <div className="mt-8 flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-4">
          <Link
            href="/contact"
            className="bg-[#f59e0b] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 flex items-center space-x-2"
          >
            <span>Book a Local Plumber</span>
            <ArrowRight size={20} />
          </Link>
          <a
            href="tel:0861666783"
            className="flex items-center space-x-2 text-lg font-bold"
          >
            <Phone size={24} />
            <span>0861 666 783</span>
          </a>
        </div>
      </div>
    </section>
  );
};

const ServicesOverview = () => {
  const servicesRef = useRef(null);
  const services = [
    {
      name: "Leak Detection & Repair",
    },
    {
      name: "Drain Unblocking",
    },
    {
      name: "Water Meters & Water Systems",
    },
    {
      name: "Geyser Installation",
    },
    {
      name: "Bathroom & Kitchen Renovation",
    },
    {
      name: "Plumbing Certificate of Compliance (COC)",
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
    <section className="py-20 bg-white">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold font-serif text-center mb-12">
          Our Services
        </h2>
        <div
          ref={servicesRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <div key={index} className="bg-light p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold font-serif mb-4">
                {service.name}
              </h3>
              <Link
                href="/services"
                className="text-[#f59e0b] font-bold flex items-center space-x-2"
              >
                <span>Learn More</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonialsRef = useRef(null);
  const reviews = [
    {
      quote:
        "Team was quick and efficient, very happy with the work they did. would recommend them to friends and family.",
    },
    {
      quote:
        "Always friendly and helpful. Monster have come to our rescue numerous times. Professional, they get the job done, no worries!",
    },
    {
      quote:
        "Quick Reliable and Honest -- People I like to do business with. Thanks to All Divisions!!!!",
    },
  ];

  useEffect(() => {
    const el = testimonialsRef.current;
    gsap.fromTo(
      (el as any).children,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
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
    <section className="py-20 bg-light">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold font-serif text-center mb-12">
          What Our Clients Say
        </h2>
        <div ref={testimonialsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md">
              <p className="text-lg mb-4">{review.quote}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AreasServed = () => {
  const areas = {
    "Cape Peninsula": ["CBD", "Woodstock", "Pinelands", "Camps Bay"],
    "Northern Suburbs": [
      "Bellville",
      "Durbanville",
      "Goodwood",
      "Stikland",
      "Brackenfell",
      "Kraaifontein",
      "Kuilsriver",
      "Parow",
    ],
    "Southern Suburbs": [
      "Claremont",
      "Constantia",
      "Newlands",
      "Kirstenhof",
      "Plumstead",
      "Kenilworth",
      "Wynberg",
      "Grassy Park",
      "Hout Bay",
      "Rondebosch",
      "Muizenberg",
    ],
    "West Coast": [
      "Milnerton",
      "Melkbosstrand",
      "Atlantic Beach",
      "West Beach",
      "Grotto Bay",
      "Atlantis",
      "Yzerfontein",
      "Langebaan",
      "Darling",
      "Table View",
      "Parklands",
      "Sunningdale",
    ],
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold font-serif text-center mb-12">
          Areas We Serve
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(areas).map(([region, suburbs]) => (
            <div key={region}>
              <h3 className="text-xl font-bold font-serif mb-4">{region}</h3>
              <ul className="space-y-2 text-sm opacity-80">
                {suburbs.map((suburb) => (
                  <li key={suburb}>{suburb}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="bg-[#1a3c6b] text-white">
      <div className="container mx-auto text-center py-20">
        <h2 className="text-4xl font-bold font-serif max-w-2xl mx-auto">
          Ready to get your plumbing sorted?
        </h2>
        <div className="mt-8">
          <Link
            href="/contact"
            className="bg-[#f59e0b] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 flex items-center space-x-2 mx-auto w-fit"
          >
            <span>Book a Local Plumber</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <Testimonials />
      <AreasServed />
      <CTA />
    </>
  );
}
