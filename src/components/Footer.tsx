"use client";
import FooterImage from "../images/footer-bg.avif";
import MobileFooterImage from "../images/footer-bg-mobile.avif"
import { useState, useEffect } from "react";
import Image from "next/image";
import Logo from "../images/logo-footer.svg";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <div className="min-h-[90dvh] py-10 md:py-20 px-6 [1000px]:px-0 flex flex-col justify-between gap-10 md:gap-0" style={{
      backgroundImage: isMobile ? `url(${MobileFooterImage.src})` : `url(${FooterImage.src})`,
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundSize: "cover"
    }}>

      <div className="max-w-355 w-full mx-auto flex items-center gap-2 shrink-0 cursor-pointer">
        <Image src={Logo} alt='Company Logo' className='w-52 h-full object-cover fill-[#0076e4]' />
      </div>

      <div className="w-full max-w-355 mx-auto grid grid-cols-2 md:grid-cols-3 gap-4">
        <ul className="flex flex-col gap-2 text-sm md:text-lg">
          <li className="font-bold">Learn More</li>
          <li>About Us</li>
          <li>Privacy Policy</li>
          <li>Terms of Use</li>
          <li>Research Index</li>
          <li>Site Map</li>
        </ul>
        <ul className="flex flex-col gap-2 text-sm md:text-lg">
          <li className="font-bold">Help</li>
          <li>Help FAQs</li>
          <li>Customer Services</li>
          <li>Return Policy</li>
        </ul>
        <ul className="flex flex-col gap-2 text-sm md:text-lg col-span-2 md:col-span-1">
          <li className="font-bold">Recent Reports Covering</li>
          <li>Tariff Impacts</li>
          <li>Cybersecurity</li>
          <li>Gene Therapy</li>
          <li>Healthcare Analytics</li>
          <li>Fuel Cells</li>
          <li>Anti Obesity Drugs</li>
          <li>Natural Language Processing</li>
          <li>Drone Logistics</li>
        </ul>
      </div>

      <div className="max-w-355 w-full mx-auto">
        <div className="ml-0 mr-auto flex items-center gap-2">
          <FaXTwitter className="rounded-full bg-[#0076e4] fill-white text-4xl p-2" />
          <FaLinkedinIn className="rounded-full bg-[#0076e4] fill-white text-4xl p-2" />
        </div>
      </div>
    </div>
  )
}