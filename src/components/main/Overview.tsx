"use client"
export default function Overview() {

  return (
    <div className="w-full bg-[#f5faff] py-10">
      <div className="px-4 max-w-5xl mx-auto overview_grid items-stretch **:w-full text-left">
        <div className="flex flex-col border border-black/5 border-t-0 border-b-0 border-l-0 p-5">
          <h2 className="text-3xl md:text-5xl font-bold">410</h2>
          <div className="text-sm mt-3 font-semibold ">Publishers in our collection</div>
        </div>
        <div className="flex flex-col border border-black/5 border-t-0 border-b-0 border-r-0 md:border-r p-5">
          <h2 className="text-3xl md:text-5xl font-bold">1.61M+</h2>
          <div className="text-sm mt-3 font-semibold ">Reports in our collection</div>
        </div>
        <div className="flex flex-col border border-black/5 border-t-0 border-b-0 p-5">
          <h2 className="text-3xl md:text-5xl font-bold">80K+</h2>
          <div className="text-sm mt-3 font-semibold ">Reports added per month</div>
        </div>
        <div className="flex flex-col border border-black/5 border-t-0 border-b-0 border-r-0 p-5">
          <h2 className="text-3xl md:text-5xl font-bold">1,390</h2>
          <div className="text-sm mt-3 font-semibold ">Industries covered</div>
        </div>
      </div>
    </div>
  )
}