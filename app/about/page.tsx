
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutPage = () => {
  const aboutRef = useRef(null);
  const valuesRef = useRef(null);

  useEffect(() => {
    const el = aboutRef.current;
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

    const valuesEl = valuesRef.current;
    gsap.fromTo(
      (valuesEl as any).children,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.2,
        scrollTrigger: {
          trigger: valuesEl,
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
      <div ref={aboutRef} className="container mx-auto py-20">
        <h1 className="text-4xl font-bold font-serif text-center mb-12">
          About CT Plumbers
        </h1>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg opacity-80">
            Established in 1987, Monster Plumbing has been serving the Cape
            Town community for over 30 years. We are a family-owned business
            that takes pride in our work and our commitment to customer
            satisfaction. Our team of qualified and experienced plumbers is
            dedicated to providing the highest quality plumbing services at
            affordable prices.
          </p>
        </div>
      </div>

      <div className="bg-light py-20">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-serif text-center mb-12">
            Our Values
          </h2>
          <div
            ref={valuesRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            <div>
              <h3 className="text-2xl font-bold font-serif mb-4">Honesty</h3>
              <p className="opacity-80">
                We believe in being upfront and transparent with our clients. We
                will always provide you with an honest assessment of the work
                that needs to be done and a fair and accurate quote.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold font-serif mb-4">Reliability</h3>
              <p className="opacity-80">
                We know that plumbing problems can be stressful. That's why we
                are committed to being there for you when you need us most. We
                offer 24/7 emergency services and will always arrive on time and
                ready to work.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold font-serif mb-4">Quality</h3>
              <p className="opacity-80">
                We take pride in our workmanship and use only the highest quality
                materials. We are so confident in our work that we offer a
                100% satisfaction guarantee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
