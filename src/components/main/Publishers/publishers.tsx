"use client";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function Publishers() {

  const Explore_Publications = [
    {
      id: 1,
      title: "BCC Research",
      link1: "Life Sciences",
      link2: "Heavy Industry",
      link3: "Technology & Media"
    },
    {
      id: 2,
      title: "Global Industry Analysts",
      link1: "Heavy Industry",
      link2: "Life Sciences",
      link3: "Technology & Media"
    },
    {
      id: 3,
      title: "DelveInsight",
      link1: "Life Sciences",
      link2: "Pharmaceuticals",
      link3: "Medical Devices"
    },
    {
      id: 4,
      title: "GlobalData",
      link1: "Heavy Industry",
      link2: "Company Reports",
      link3: "Life Sciences"
    },
    {
      id: 5,
      title: "TechNavio",
      link1: "Heavy Industry",
      link2: "Technology & Media",
      link3: "Manufacturing & Construction"
    },
    {
      id: 6,
      title: "iData Research, Inc.",
      link1: "Life Sciences",
      link2: "Medical Devices",
      link3: "Pharmaceuticals"
    },
    {
      id: 7,
      title: "Euromonitor International",
      link1: "Consumer Goods",
      link2: "Consumer Goods & Retailing",
      link3: "Food & Beverages"
    },
    {
      id: 8,
      title: "BIS Research",
      link1: "Heavy Industry",
      link2: "Life Sciences",
      link3: "Technology & Media"
    }
  ]

  return (
    <div className="flex flex-col gap-2">

      {/* Heading and Button */}
      <div className="flex items-center justify-between my-5">
        <h1 className="text-3xl spectral-extrabold tracking-tighter">Explore Publishers</h1>
        <Link href="" className="outline-2 rounded outline-[#0070e0] py-1 px-5 hover:bg-[#0070e0] hover:text-white transition-colors text-sm font-semibold">
          <span>View All Publishers</span>
        </Link>
      </div>

      {/* Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-rows-1 [1200px]:grid-rows-4 [1400px]:grid-rows-2 gap-6">
        {Explore_Publications.map((publication: any) => (
          <div key={publication.id} className="w-full h-full bg-[#f5faff] p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between cursor-pointer group">
              <h2 className="text-md font-bold group-hover:underline">{publication.title}</h2>
              <span><FaArrowRight size={12} className="text-[#0070e0] group-hover:translate-x-2 transition-transform" /></span>
            </div>
            <ul className="flex flex-col gap-2 text-xs font-semibold text-[#0070e0] underline">
              <li><Link href="">{publication.link1}</Link></li>
              <li><Link href="">{publication.link2}</Link></li>
              <li><Link href="">{publication.link3}</Link></li>
            </ul>
          </div>
        ))}

      </div>
    </div>
  )
}