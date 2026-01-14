"use client";
import React, { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Goods from "../../../images/carousel-images/Goods.avif"
import Food from "../../../images/carousel-images/Food.avif"
import Manufacturing from "../../../images/carousel-images/Construction.avif"
import Pharmaceuticals from "../../../images/carousel-images/Pharmaceuticals.avif"
import Networking from "../../../images/carousel-images/Networking.avif"
import Energy from "../../../images/carousel-images/Energy.avif"
import Software from "../../../images/carousel-images/Software-and-Enterprise-Computing.avif"
import Automotive from "../../../images/carousel-images/Automotive.avif"
import MedicalDevices from "../../../images/carousel-images/Medical-Devices.avif"
import Dieseas from "../../../images/carousel-images/Diseases-and-Conditions.avif"

const ReportCard = ({ title, image, text }: { title: string, image: string, text: string }) => (
  /* Logic: 
     - Desktop (1200px+): 8 cards (w-[12.5%])
     - Tablet (1000px-1199px): 6 cards (w-[16.66%])
     - Small Tablet (750px-999px): 2 cards (w-1/2)
     - Mobile: 1 card (w-full)
  */
  <div className="flex px-2 w-full sm:w-1/2 md:w-2/8 lg:w-2/12 h-full snap-start">
    <div className="group w-200 md:w-100 h-80 border overflow-clip bg-white relative snap-start">

      {/* IMAGE */}
      <div className="h-45 overflow-hidden transition-transform duration-500 group-hover:-translate-y-full">
        <img
          src={image}
          alt="Food"
          className="w-full h-full object-cover"
        />
      </div>

      {/* CONTENT */}
      <div className="h-50 p-4 flex flex-col relative">

        {/* TOP TEXT BLOCK */}
        <div className="transition-all duration-500 group-hover:-mt-45">
          <p className="text-xs tracking-widest text-gray-600 mb-4 md:mb-1">
            REPORTS FOR
          </p>

          <h2 className="text-xl font-semibold mb-2 leading-1 md:leading-5">
            {title}
          </h2>

          <p className="text-sm text-gray-700 leading-snug font-medium opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 line-clamp-8">
            {text}
          </p>
        </div>

        {/* BOTTOM LINK (ALWAYS VISIBLE) */}
        <Link
          href="#"
          className="text-blue-600 font-medium mt-auto pt-4 absolute bottom-18"
        >
          Explore Reports
        </Link>
      </div>
    </div >
  </div >


);

const CustomNextSlider = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      // Fixed scroll amount per click
      const scrollAmount = clientWidth > 400 ? 300 : 200;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const data = [
    {
      title: "Consumer Goods & Retailing",
      image: Goods.src,
      text: "A dynamic and diverse sector, encompassing a wide range of products and services, from household essentials, cosmetics and personal care,consumer electronics, and general retailing trends."
    },
    {
      title: "Food",
      image: Food.src,
      text: "Reports and industry analysis for the global  and regional food markets, covering various segments such as baked goods, dairy products, meat and poultry, food packaging, food safety, and more."
    },
    {
      title: "Manufacturing & Construction",
      image: Manufacturing.src,
      text: "A cornerstone of the global economy, driving growth, innovation, and job creation, topics include packaging, machines, materials, plumbing, home building, 3D Printing, industrial automation, and more."
    },
    {
      title: "Pharmaceuticals",
      image: Pharmaceuticals.src,
      text: "A vital part of the healthcare landscape, pharmaceutical market research will examine topics including dietary supplements, drug delivery, drug discovery, OTC drigs, drug packaging, as well as diseases and treatments."
    },
    {
      title: "Computer Hardware & Networking",
      image: Networking.src,
      text: "The computer hardware and networking industry is a rapidly evolving sector driven by technological advancements such as artificial intelligence, cloud computing, and 5G technology. It encompasses a wide range of markets including computer equipment, electronics, and networks, with businesses leveraging market research to stay competitive and informed."
    },
    {
      title: "Energy",
      image: Energy.src,
      text: "Fueling our homes and powering our industries, the energy market reports explore topics such as battery technology, electricity, energy storage, wind, natural gas, petroleum, and solar."
    },
    {
      title: "Medical Devices",
      image: MedicalDevices.src,
      text: "Covering a wide range of key segments including cardiovascular devices, catheters, dental equipment, durable medical equipment, endoscopy, minimally invasive surgery, ophthalmic devices, orthopedics, surgical equipment, wound care, and much more."
    },
    {
      title: "Diseases & Conditions",
      image: Dieseas.src,
      text: "Industry analysis and insights for various diseases and conditions, including diabetes, hypertension, cancer, obesity, gout, anemia and numerous others. It also offers insights into the market size, forecasting, and trends for treatments associated with these conditions."
    },
    {
      title: "Automotive",
      image: Automotive.src,
      text: "In a time of technological advancements, environmental considerations, and changing consumer tastes, automotive market research looks as topics such as electric vehicles, manufacturing, aftermarket products and services, car parts and suppliers, as well as automotive safety and technology trends."
    },
    {
      title: "Software & Enterprise Computing",
      image: Software.src,
      text: "The Software &amp; Enterprise Computing industry is rapidly evolving, driven by advancements in cloud computing, artificial intelligence, and edge computing. It encompasses a wide range of markets including CRM, internet applications, security, and software services."
    }
  ];

  return (
    <div className="relative w-full max-w-380 mx-auto py-8">

      {/* Navigation Arrows - Image ki tarah subtle */}
      <button
        onClick={() => scroll('left')}
        className="absolute -left-2 md:left-0 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 p-1.5 rounded-full shadow-sm hover:bg-blue-50"
      >
        <ChevronLeft className="w-4 h-4 text-blue-600" />
      </button>

      {/* Main Container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory w-full"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {data.map((item, index) => (
          <ReportCard key={index} title={item.title} image={item.image} text={item.text} />
        ))}
      </div>

      <button
        onClick={() => scroll('right')}
        className="absolute -right-2 md:right-0 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 p-1.5 rounded-full shadow-sm hover:bg-blue-50"
      >
        <ChevronRight className="w-4 h-4 text-blue-600" />
      </button>
    </div>
  );
};

export default CustomNextSlider;