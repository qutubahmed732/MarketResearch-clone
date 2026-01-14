"use client";
import Image from "next/image"
import Link from "next/link";
import logo from "../images/logo.png";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "./ui/popover";
import { IoSearch, IoCartOutline } from "react-icons/io5";
import { FaChevronDown } from "react-icons/fa";
import { HiOutlineChevronDown } from "react-icons/hi2";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  function Transition() {
    setOpen(!open)
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 bg-[#0076e4] shadow-sm transition-all duration-300 ${isScrolled ? "px-2 py-2" : "px-2 py-5"}`}>

        <div className="max-w-360 mx-auto flex items-center justify-between gap-0">
          {/* logo */}
          <div className="flex items-center gap-2 shrink-0 cursor-pointer">
            <Image src={logo} alt='logo' className={`h-full object-cover transition-all duration-300 ${isScrolled ? "w-40" : "w-50 md:w-full"}`} />
          </div>

          {/* Form + Navigation */}
          <div className="hidden min-[1001px]:flex flex-1 items-center justify-between gap-5 ml-10">
            {/* Search Input Container */}
            <form className="relative w-full max-w-178">
              <div className="form-hidden bg-white rounded-4xl py-0.5 pr-1 w-full">
                <Input width={200} type="text" placeholder="Search Reports" className="placeholder:text-md placeholder:text-black border-none outline-none" />
                <Button className="bg-transparent hover:bg-transparent cursor-pointer text-black hover:text-gray-400"><IoSearch className="scale-150" /></Button>
              </div>
            </form>

            <div className="flex items-center gap-12 font-medium text-[14px] shrink-0">

              <ul className="flex items-center gap-3 shrink-0">
                <li className="cursor-pointer">
                  <Popover>
                    <PopoverTrigger asChild className="text-white">
                      <p className="text-white group flex items-center justify-between gap-3">Resources <span><FaChevronDown className="h-4 w-4 shrink-0 group-data-[state=open]:rotate-180" /></span></p>
                    </PopoverTrigger>
                    <PopoverContent className="flex flex-col w-full">
                      <Link href={""}>Market Research Blog</Link>
                      <Link href={""}>Research Assistance</Link>
                      <Link href={""}>Research for Students</Link>
                    </PopoverContent>
                  </Popover>
                </li>
                <li className="text-white">
                  <Link href="">Help</Link>
                </li>
              </ul>

              <ul className="text-white flex items-center gap-1 shrink-0">
                <li><Link href="">Log In |</Link></li>
                <li><Link href=""> Register</Link></li>
              </ul>
            </div>
          </div>

          <div className="flex items-center gap-2 pl-10">

            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="w-8 h-auto hover:bg-[#0059b3] p-0.5 rounded min-[1001px]:hidden"
            >
              <IoSearch className="w-full h-full text-white" />
            </button>

            <div className="w-8 h-auto hover:bg-[#0059b3] p-0.5 rounded">
              <IoCartOutline className="w-full h-full text-white" />
            </div>

            <button
              onClick={Transition}
              className="flex min-[1001px]:hidden flex-col justify-center gap-1.5 mx-auto mt- p-1 rounded cursor-pointer"
            >
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 origin-center ${open ? "rotate-45 translate-y-2" : "rotate-0 translate-y-0"
                  }`}
              />
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${open ? "opacity-0 scale-0" : "opacity-100 scale-100"
                  }`}
              />
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 origin-center ${open ? "-rotate-45 -translate-y-2" : "rotate-0 translate-y-0"
                  }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Search Bar */}
      {isSearchOpen && (
        <div className="fixed left-0 right-0 z-45 bg-[#0076e4] px-2 py-3 min-[1001px]:hidden" style={{ top: isScrolled ? "48px" : "75px" }}>
          <form className="max-w-360 mx-auto relative w-full">
            <div className="bg-white rounded-4xl py-2 px-4 pr-1 w-full flex items-center">
              <input 
                type="text" 
                placeholder="Search Reports" 
                className="w-full outline-none border-none text-md placeholder:text-gray-400"
                autoFocus
              />
              <button type="submit" className="p-2 hover:bg-gray-100 rounded-full">
                <IoSearch className="w-5 h-5 text-black" />
              </button>
            </div>
          </form>
        </div>
      )}

      <div className={`fixed left-0 right-0 z-40 hidden min-[1060px]:flex items-center justify-center bg-[#334252] transition-all duration-300 ${isScrolled ? "top-14 py-2" : "top-22.5 py-2"}`}>
        <div className="max-w-7xl">
          <ul className="text-white flex justify-between items-center text-sm md:text-md md:gap-5 **:flex **:items-center **:gap-1 **:text-md">
            <li>
              <Popover>
                <PopoverTrigger asChild>
                  <p className="font-semibold">Consumer Goods <HiOutlineChevronDown className="font-light" /></p>
                </PopoverTrigger>
                <PopoverContent className="border-none flex flex-col w-200 relative overflow-hidden rounded-none shadow-2xl mt-3 ml-1">
                  <div className="absolute top-0 left-0 w-full h-1 before:absolute before:top-0 before:left-0 before:w-full before:h-1.5 before:bg-blue-800"></div>

                  <div className="py-2">
                    <Link href="" className="text-xl font-bold">Consumer Goods Market Research</Link>
                  </div>
                  <hr className="border-black my-1" />
                  <ul className="flex gap-30">
                    <li>
                      <Link href="" className="text-lg font-semibold">Consumer Goods & Retailing</Link>
                      <ul className="**:pl-2">
                        <li>Apperal</li>
                        <li>Consumer Electronics</li>
                        <li>Consumer Goods & Retailing Company Reports</li>
                        <li>Consumer Services</li>
                        <li>Cosmetics & Personal Care</li>
                        <li>House & Home</li>
                        <li>Luxury Goods</li>
                        <li>Office Furniture</li>
                        <li>Office Supplies</li>
                        <li>Pet Services & Supplies</li>
                        <li>Retailing</li>
                        <li>Sporting Goods</li>
                        <li>Tobacco Products</li>
                        <li>Toys and Games</li>
                      </ul>
                    </li>
                    <li>
                      <Link href="" className="text-lg font-semibold">Travel & Leisure</Link>
                      <ul className="**:pl-2">
                        <li>Entertainment</li>
                        <li>Travel Services</li>
                      </ul>
                    </li>
                  </ul>
                </PopoverContent>
              </Popover>
            </li>
            <li>
              <Popover>
                <PopoverTrigger asChild>
                  <p className="font-semibold">Food & Beverages <HiOutlineChevronDown className="font-light" /></p>
                </PopoverTrigger>
                <PopoverContent className="w-screen max-h-screen overflow-y-auto border-none flex flex-col relative overflow-hidden rounded-none shadow-2xl mt-3">
                  <div className="absolute top-0 left-0 w-full h-1 before:absolute before:top-0 before:left-0 before:w-full before:h-1.5 before:bg-blue-800"></div>
                  <div className="py-2">
                    <Link href="" className="text-xl font-bold">Food & Beverage Market Research</Link>
                  </div>
                  <hr className="border-black my-1" />

                  <ul className="flex justify-between">
                    <li>
                      <Link href="">Agriculture</Link>
                      <ul className="max-h-full overflow-y-auto">
                        <li>Agriculture Equipment</li>
                        <li>Agribusiness</li>
                        <li>Agriculture Company Reports</li>
                        <li>Animal & Livestock Feed</li>
                        <li>Apiculture</li>
                        <li>Aquaculture</li>
                        <li>Commodities</li>
                        <li>Crop Development & Farming</li>
                        <li>Dairy Products</li>
                        <li>Farming</li>
                        <li>General Agriculture</li>
                        <li>Hunting & Fishing</li>
                        <li>Livestock</li>
                        <li>Organic Farming</li>
                        <li>Technology & E-Commerce</li>
                        <li>Tobacco Products</li>
                        <li>Tractors & Farm Machinery</li>
                      </ul>
                    </li>
                    <li>
                      <Link href="">Beverages</Link>
                      <ul>
                        <li>Alcoholic Beverages</li>
                        <li>Beer</li>
                        <li>Beverage Manufacturing</li>
                        <li>Beverage Packaging</li>
                        <li>Beverages Company Reports</li>
                        <li>Bottled Water</li>
                        <li>Coffee & Tea</li>
                        <li>Energy Drinks</li>
                        <li>General Beverages</li>
                        <li>Juices</li>
                        <li>Milk and Dairy</li>
                        <li>Nutraceuticals</li>
                        <li>Ready to Drink</li>
                        <li>Soft Drinks</li>
                        <li>Sports Nutrition</li>
                        <li>Wine</li>
                      </ul>
                    </li>
                    <li>Food</li>
                    <li>Food Service & Hospitality</li>
                  </ul>
                </PopoverContent>
              </Popover>
            </li>
            <li>
              <Popover>
                <PopoverTrigger asChild>
                  <p className="font-semibold">Heavy Industry <HiOutlineChevronDown className="font-light" /></p>
                </PopoverTrigger>
                <PopoverContent>
                  <div className="py-2">
                    <Link href="" className="text-xl font-bold">Food & Beverage Market Research</Link>
                  </div>
                </PopoverContent>
              </Popover>
            </li>
            <li>
              <Popover>
                <PopoverTrigger asChild>
                  <p className="font-semibold">Service Industries <HiOutlineChevronDown className="font-light" /></p>
                </PopoverTrigger>
                <PopoverContent>
                  <div className="py-2">
                    <Link href="" className="text-xl font-bold">Food & Beverage Market Research</Link>
                  </div>
                </PopoverContent>
              </Popover>
            </li>
            <li>
              <Popover>
                <PopoverTrigger asChild>
                  <p className="font-semibold">Public Sector <HiOutlineChevronDown className="font-light" /></p>
                </PopoverTrigger>
                <PopoverContent>
                  <div className="py-2">
                    <Link href="" className="text-xl font-bold">Food & Beverage Market Research</Link>
                  </div>
                </PopoverContent>
              </Popover>
            </li>
            <li>
              <Popover>
                <PopoverTrigger asChild>
                  <p className="font-semibold">Life Sciences <HiOutlineChevronDown className="font-light" /></p>
                </PopoverTrigger>
                <PopoverContent>
                  <div className="py-2">
                    <Link href="" className="text-xl font-bold">Food & Beverage Market Research</Link>
                  </div>
                </PopoverContent>
              </Popover>
            </li>
            <li>
              <Popover>
                <PopoverTrigger asChild>
                  <p className="font-semibold">Tech & Media <HiOutlineChevronDown className="font-light" /></p>
                </PopoverTrigger>
                <PopoverContent>
                  <div className="py-2">
                    <Link href="" className="text-xl font-bold">Food & Beverage Market Research</Link>
                  </div>
                </PopoverContent>
              </Popover>
            </li>
            <li>
              <Popover>
                <PopoverTrigger asChild>
                  <p className="font-semibold">Marketing <HiOutlineChevronDown className="font-light" /></p>
                </PopoverTrigger>
                <PopoverContent>
                  <div className="py-2">
                    <Link href="" className="text-xl font-bold">Food & Beverage Market Research</Link>
                  </div>
                </PopoverContent>
              </Popover>
            </li>
            <li>
              <Popover>
                <PopoverTrigger asChild>
                  <p className="font-semibold">More <HiOutlineChevronDown className="font-light" /></p>
                </PopoverTrigger>
                <PopoverContent>
                  <div className="py-2">
                    <Link href="" className="text-xl font-bold">Food & Beverage Market Research</Link>
                  </div>
                </PopoverContent>
              </Popover>
            </li>
          </ul>
        </div>
      </div>

      {/* Mobile Menu - Hidden on Desktop */}
      <div 
        className={`fixed left-0 right-0 top-0 z-30 bg-black/50 transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ 
          top: isScrolled ? "56px" : "80px",
          height: `calc(100vh - ${isScrolled ? "56px" : "80px"})`
        }}
        onClick={() => setOpen(false)}
      >
        <div 
          className="bg-white w-full h-full overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-4 py-6 flex flex-col gap-6">
            <Link href="" className="text-lg font-semibold text-gray-800 hover:text-[#0076e4]">Consumer Goods</Link>
            <Link href="" className="text-lg font-semibold text-gray-800 hover:text-[#0076e4]">Food & Beverages</Link>
            <Link href="" className="text-lg font-semibold text-gray-800 hover:text-[#0076e4]">Heavy Industry</Link>
            <Link href="" className="text-lg font-semibold text-gray-800 hover:text-[#0076e4]">Service Industries</Link>
            <Link href="" className="text-lg font-semibold text-gray-800 hover:text-[#0076e4]">Public Sector</Link>
            <Link href="" className="text-lg font-semibold text-gray-800 hover:text-[#0076e4]">Life Sciences</Link>
            <Link href="" className="text-lg font-semibold text-gray-800 hover:text-[#0076e4]">Tech & Media</Link>
            <Link href="" className="text-lg font-semibold text-gray-800 hover:text-[#0076e4]">Marketing</Link>
            <hr className="my-2" />
            <Link href="" className="text-base text-gray-700 hover:text-[#0076e4]">Resources</Link>
            <Link href="" className="text-base text-gray-700 hover:text-[#0076e4]">Help</Link>
            <Link href="" className="text-base text-gray-700 hover:text-[#0076e4]">Log In</Link>
            <Link href="" className="text-base text-gray-700 hover:text-[#0076e4]">Register</Link>
          </div>
        </div>
      </div>
    </>
  )
}