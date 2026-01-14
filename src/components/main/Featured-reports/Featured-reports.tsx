"use client"

import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import CarouselControl from "@/components/CarouselControl";
import cardBG from "../../../../public/card-bg.png";
import cardBG1 from "../../../images/card-report-1.avif";
import cardBG2 from "../../../images/card-report-4.avif";
import cardBG3 from "../../../images/card-report-3.avif";
import cardBG4 from "../../../images/card-report-2.avif";

export default function FeaturedReports() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isLeftDisabled, setIsLeftDisabled] = useState(true);
  const [isRightDisabled, setIsRightDisabled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const checkScroll = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setIsLeftDisabled(scrollLeft === 0);
      setIsRightDisabled(scrollLeft + clientWidth >= scrollWidth - 10);
      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      setScrollProgress(progress);
    }
  };

  useEffect(() => {
    checkScroll();
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('scroll', checkScroll);
      window.addEventListener('resize', checkScroll);
      return () => {
        carousel.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
      };
    }
  }, []);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      
      // Determine number of visible cards based on screen width
      let visibleCards = 1; // small screens
      if (window.innerWidth >= 1024) {
        visibleCards = 4; // large screens (lg: 1/4 width)
      } else if (window.innerWidth >= 768) {
        visibleCards = 3; // medium screens (md: 1/3 width)
      }
      
      const cardWidth = clientWidth / visibleCards;
      const scrollAmount = cardWidth + 8; // card width + gap
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      carouselRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
      setTimeout(checkScroll, 600);
    }
  };

  const FeaturedReports = [
    {
      id: 1,
      reportCard: cardBG1,
      text: "Small Business Credit Card Trends 2025",
      metaData1: "Packaged Facts",
      metaData2: "Oct 2025",
      metaData3: "96 Pages",
      price: "4,500",
    },
    {
      id: 2,
      reportCard: cardBG2,
      text: "Electrolyzers Market, by Technology (ALK, AEM, PEM, SOEC)",
      metaData1: "MarketsandMarkets",
      metaData2: "Nov 2025",
      metaData3: "330 pages",
      price: "4,950",
    },
    {
      id: 3,
      reportCard: cardBG3,
      text: "Consumer Appliances in the US",
      metaData1: "Euromonitor International",
      metaData2: "Nov 2025",
      metaData3: "101 pages",
      price: "2,925"
    },
    {
      id: 4,
      reportCard: cardBG1,
      text: "United States Liquid Biopsy Market",
      metaData1: "Apelo Consulting Pvt",
      metaData2: "Nov 2025",
      metaData3: "306 pages",
      price: "2,925"
    },
    {
      id: 5,
      reportCard: cardBG4,
      text: "Global Outpatient Surgical Procedures Market 2026",
      metaData1: "GlobalInfoResearch",
      metaData2: "Dec 2025",
      metaData3: "91 pages",
      price: "3,480"
    },
    {
      id: 6,
      reportCard: cardBG2,
      text: "2025 Medical and Diagnostic Laboratories Global Market Size",
      metaData1: "Kentley Insights",
      metaData2: "Dec 2025",
      metaData3: "45 pages",
      price: "295"
    },
    {
      id: 7,
      reportCard: cardBG1,
      text: "Artificial Intelligence Regulation & Compliance",
      metaData1: "H Heuristics",
      metaData2: "Oct 2025",
      metaData3: "23 pages",
      price: "250"
    },
    {
      id: 8,
      reportCard: cardBG3,
      text: "Commercial Printing",
      metaData1: "First Research, Inc.",
      metaData2: "Nov 2025",
      price: "129"
    },
    {
      id: 9,
      reportCard: cardBG1,
      text: "BrainLAB AG - Strategic SWOT Analysis Review",
      metaData1: "GlobalData",
      metaData2: "Nov 2025",
      metaData3: "34 pages",
      price: "125"
    },
  ];

  return (
    <div className="mt-10 flex flex-col">
      <div className="flex items-center justify-between my-5">
        <h1 className="text-3xl spectral-extrabold tracking-tighter">Featured Reports</h1>
        <div className="hidden md:flex items-center gap-2">
          <button disabled={isLeftDisabled} onClick={() => scrollCarousel('left')} className={`rounded-full p-1 transition-colors ${
            isLeftDisabled ? 'bg-gray-300 cursor-not-allowed text-gray-500' : 'bg-[#E0F0FF] cursor-pointer hover:bg-[#188eff] hover:text-white'
          }`}>
            <FaAngleLeft size={25} />
          </button>
          <button disabled={isRightDisabled} onClick={() => scrollCarousel('right')} className={`rounded-full p-1 transition-colors ${
            isRightDisabled ? 'bg-gray-300 cursor-not-allowed text-gray-500' : 'bg-[#E0F0FF] cursor-pointer hover:bg-[#188eff] hover:text-white'
          }`}>
            <FaAngleRight size={25} />
          </button>
        </div>
      </div>

      {/* CARDS */}
      <div ref={carouselRef} className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory gap-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}>
        {/* SINGLE CARD */}
        {FeaturedReports.map((feature: any) => (
          <div key={feature.id} className="group border-2 shrink-0 w-full md:w-1/3 lg:w-1/4 h-112.5 p-3 flex flex-col gap-2  transition-colors duration-300 hover:border-yellow-300 snap-start">
            <div className="relative w-full h-[55%] overflow-hidden">
              <Image src={cardBG} alt="" width={100} height={100} className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-600 ease-linear" />
              <Image
                src={feature.reportCard}
                alt=""
                width={100}
                height={100}
                unoptimized
                className="object-contain absolute top-1/2 left-1/2 -translate-1/2 w-1/2 h-[70%] z-10"
              />
            </div>
            <div className="w-full h-[45%] flex flex-col justify-between">
              <div className="flex flex-col gap-2">
                <h2 className="text-lg text-blue-400 font-bold tracking-tighter">{feature.text}</h2>
                <p className="text-xs font-semibold"><span>{feature.metaData1}</span> | <span>{feature.metaData2}</span> | <span>{feature?.metaData3}</span></p>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-lg font-bold">
                  USD ${feature.price}
                </div>
                <button className="text-sm font-bold bg-yellow-500 py-2 px-5 rounded cursor-pointer hover:bg-yellow-400">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        ))}

      </div>

      {/* Mobile Carousel Control */}
      <div className="mt-4">
        <CarouselControl
          onLeftClick={() => scrollCarousel('left')}
          onRightClick={() => scrollCarousel('right')}
          isLeftDisabled={isLeftDisabled}
          isRightDisabled={isRightDisabled}
          scrollProgress={scrollProgress}
          onProgressChange={(value) => {
            if (carouselRef.current) {
              const scrollWidth = carouselRef.current.scrollWidth - carouselRef.current.clientWidth;
              const newScroll = (value / 100) * scrollWidth;
              carouselRef.current.scrollTo({ left: newScroll, behavior: 'smooth' });
            }
          }}
        />
      </div>
    </div>
  )
}