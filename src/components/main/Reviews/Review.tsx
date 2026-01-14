"use client";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { useState } from "react";
import { MdFormatQuote } from "react-icons/md";

export default function Reviews() {
  const [id, setId] = useState(1);

  const reviews = [
    {
      id: 1,
      text: "MarketResearch.com/Profound.com helps us have an idea of market size on our current and prospective markets [...] it helps us verify our educated guesses/experiences regarding the market [...] Suzanne and Kathy have been great in answering questions about specific reports - whether it be pricing on reports, clarification about a particular table in a report through the provider, helping us break out specific content with the provider, or finding reports that would address our questions.",
      author: "Lifetime Products, Inc."
    },
    {
      id: 2,
      text: "MarketResearch.com provides access to great data. The staff is always willing to help me find exactly what I need. It's nice to work with a great group of people who are focused more on understanding my needs than making a sale. It makes my job easier.",
      author: "Scott D. Orleck",
      company: "Parthenon-EY"
    },
    {
      id: 3,
      text: "MarketResearch.com is a great research resource with excellent customer service. My dedicated research specialist maintains regular contact and always lets me know when new reports that apply to my project plans are available. I would recommend MarketResearch.com to anyone!",
      author: "Terry Farchione",
      company: "Harley-Davidson"
    },
    {
      id: 4,
      text: "MarketResearch.com provides our firm with comprehensive, top-line market research reports. It is not uncommon for a project to begin with a call to MarketResearch.com — their combination of breadth and depth offers a great deal of value and saves us days of valuable research time.",
      author: "Mark A. Kowalczyk",
      company: "The Hanover Insurance Group"
    },
    {
      id: 5,
      text: "Helping us understand the overall state of our industry, market intelligence and trend prediction. The research scope is broad and accurate.",
      text1: "[client support is] very timely and effective, able to assist clients in finding effective information and reports",
      company: "Green Guard Industry Ltd",
    },
    {
      id: 6,
      text: "As a global advertising agency, we always need a large and diverse platform of information, often at a moment's notice. MarketResearch.com is there for us with a comprehensive database covering many industries and geographical markets. Where else are you going to get a quick overview of useful reports, from a large variety of sources, all in one place? I depend on it.",
      author: "Alice Bromley",
      company: "DDB"
    }
  ];

  const nextSlide = () => {
    setId((prev) =>
      prev === reviews.length ? 1 : prev + 1
    );
  };

  const prevSlide = () => {
    setId((prev) =>
      prev === 1 ? reviews.length : prev - 1
    );
  };

  const review = reviews.find(item => item.id === id);

  return (
    <div className="p-10 bg-[#f5faff] flex flex-col md:flex-row items-stretch justify-between gap-5 md:gap-2">
      <div className="md:p-15 w-full md:w-1/2 text-balance">
        <div className="flex flex-col gap-5">
          <p className="tracking-widest text-lg font-semibold">Our Reviews</p>
          <h1 className="text-3xl md:text-4xl spectral-extrabold">Discover What Our Customers Are Saying About MarketResearch.com</h1>
          <p className="font-semibold md:pr-30">We are the leading provider of industry intelligence for businesses, consultants, investors, and provide excellent value to our customers.</p>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="transition-colors cursor-pointer hover:text-blue-600 bg-[#E0F0FF] rounded-full p-1"
            >
              <FaAngleLeft />
            </button>
            <span>{id}/6</span>
            <button
              onClick={nextSlide}
              className="transition-colors cursor-pointer hover:text-blue-600 bg-[#E0F0FF] rounded-full p-1"
            >
              <FaAngleRight />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 min-h-96 p-3 md:p-10 bg-[#0070e0] rounded-xl md:w-1/2">
        {review && (
          <>
            <MdFormatQuote size={80} fill="current" className="text-gray-900/50 fill-current rotate-180" />
            <div className="text-white font-semibold flex flex-col gap-6 flex-1">
              <div className="line-clamp-4">{review.text}</div>
              <div className="mt-auto">
                {review.author}
              </div>
            </div>
            <MdFormatQuote size={80} fill="current" className="text-gray-900/50 fill-current ml-auto mr-0" />
          </>
        )}
      </div>
      <div className="flex md:hidden items-center gap-2 mx-auto">
        <button
          onClick={prevSlide}
          className="transition-colors cursor-pointer hover:text-blue-600 bg-[#E0F0FF] rounded-full p-1"
        >
          <FaAngleLeft />
        </button>
        <span>{id}/6</span>
        <button
          onClick={nextSlide}
          className="transition-colors cursor-pointer hover:text-blue-600 bg-[#E0F0FF] rounded-full p-1"
        >
          <FaAngleRight />
        </button>
      </div>
    </div>
  )
}