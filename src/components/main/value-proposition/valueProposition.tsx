"use client";
import React from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import Link from 'next/link';
import SideBySideImage from '../../../images/side-by-side-home.avif';

const ValueProposition = () => {
  const features = [
    "1M+ business-critical research reports from hundreds of global research publishers",
    "Pay Only for What You Need: Purchase only the sections, chapters, tables, or charts you need",
    "Maximize your budget with guidance from your dedicated Account Management and Client Support teams",
    "Stay Ahead with Alerts: Receive timely notifications on new reports and trends relevant to your custom searches"
  ];

  return (
    <section className="w-full bg-linear-to-br from-blue-50 to-white py-8 md:py-12 lg:py-10">
      <div className="w-full mx-auto">
        {/* Grid: Column on small, Row on lg+ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-0 items-center">

          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center  order-2 lg:order-1 px-5 md:px-10">
            <h2 className="text-3xl md:text-5xl spectral-extrabold mb-6 leading-tight text-balance pr-10">
              Get a Competitive Edge: Budget Smart
            </h2>

            <p className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed font-medium">
              Profound.com is the premier corporate market research procurement service, providing up-to-date information for 700+ industry segments that offers practical business solutions to business professionals worldwide.
            </p>

            {/* FEATURES LIST */}
            <div className="space-y-3 mb-8 font-medium">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA BUTTON */}
            <div>
              <Link
                href="#"
                className="inline-block bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-4 md:px-6 py-2 md:py-3 rounded transition-colors"
              >
                Find Out More
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE SECTION */}
          <div className="relative w-full md:w-[95%] h-80 md:h-120 lg:h-[70%] order-1 lg:order-2">
            <Image
              src={SideBySideImage}
              alt="Get a Competitive Edge: Budget Smart"
              className="w-full h-full object-cover"
              priority
              fill
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;