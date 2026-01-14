import Link from "next/link";
import heroBG from "../images/hero-bg.svg";

export default function Hero() {


  return (
    <>
      <section className="hero_bg_image bg-no-repeat bg-cover bg-center h-full">
        <div className="py-5 px-4 md:py-10">
          <div className="py-20 mx-auto flex flex-col gap-4 max-w-3xl">
            <div className="text-md font-semibold uppercase">MarketResearch.com</div>
            <h1 className="text-[45px] leading-12 font-extrabold spectral-extrabold">
              The leading provider of market research reports &amp; industry analysis.
            </h1>
            <div className="text-balance font-semibold text-sm">
              Unlock industry insights with MarketResearch.com, the top source for market intelligence for immediate
              research and <Link href="">ongoing corporate needs</Link>. Experience unparalleled access
              to a wide spectrum of data providers, covering a vast range of industries, along with global and
              regional markets. Transform data into actionable insights today!
            </div>
            <div className="mx-auto flex flex-col md:flex-row items-center gap-5 mt-5">
              <Link href="" className="w-45 h-10 content-center text-center border-2 border-amber-300 bg-amber-300 hover:bg-amber-300/90 font-semibold text-lg rounded transition-colors duration-50  ">Explore Reports</Link>
              <Link href="" className="w-45 h-10 content-center text-center border-2 border-blue-500 hover:text-white hover:bg-blue-500 font-semibold text-lg rounded transition-colors duration-50">Explore Publishers</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}