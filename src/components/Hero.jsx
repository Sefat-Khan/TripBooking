export default function Hero() {
  return (
    <div>
      <section className="relative -top-20 h-fit lg:h-[900px] w-full">
        <div className="h-full relative">
          {/* Heading Info */}

          <div className="relative bg-[url('images/bg.svg')] bg-cover bg-center h-[540px] z-10">
            <div className="container mx-auto h-full">
              <div className="absolute inset-0 bg-black/30 z-20"></div>
              <div className="relative z-30 flex flex-col gap-4 justify-center items-center h-full">
                <div className="mb-4">
                  <button className="flex gap-2 items-center text-white bg-[#FAB326] hover:text-[#FAB326] hover:bg-white duration-300 px-4 py-3 rounded-full">
                    <img src="global.svg" alt="global" />

                    <a
                      href="#"
                      className="text-white hover:text-[#FAB326] duration-300"
                    >
                      Explore the world
                    </a>
                  </button>
                </div>
                <div className="text-center text-white">
                  <h1 className="text-[32px] md:text-[52px] text-white font-bold">
                    Your Gateway to Extraordinary Adventures
                  </h1>
                  <div className="text-[14px] md:text-[24px]">
                    <p>
                      Pack your bags and let Travila redefine your travel
                      experience. Where
                    </p>
                    <p>every journey is a story waiting to be told</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sponsor Info */}

          <div className="bg-[#e8ecfa]">
            <div className="container mx-auto flex flex-col gap-12 items-center py-8">
              {/* Boarding Info */}

              <div className="bg-white h-fit p-6 rounded-[12px] relative z-40 -mt-30 sm:-mt-40 md:-mt-30 w-[90%] md:w-[80%] shadow-xl flex flex-col gap-8">
                <div className="flex sm:flex-row flex-col gap-4 sm:justify-between items-center px-6 py-4">
                  <div className="flex gap-4 items-center">
                    <div className="flex gap-2 items-center">
                      <img src="toures.svg" alt="toures" />

                      <p>Tours</p>
                    </div>
                    <button className="flex items-center gap-2 hover:text-[#FAB326] text-white bg-[#FAB326] hover:bg-white duration-300 border border-[#FAB326] rounded-full px-4 py-2 cursor-pointer">
                      <img src="images/hotels.svg" alt="hotels" />
                      <a href="#" className="ml-2">
                        Hotels
                      </a>
                    </button>
                  </div>
                  <div>
                    <a
                      href="#"
                      className="text-gray-500 hover:underline hover:text-[#FAB326] duration-300"
                    >
                      Need some help?
                    </a>
                  </div>
                </div>

                <div className="border border-gray-400 w-full rounded-[12px] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 place-content-center gap-4">
                  <div className=" px-2">
                    <p className="text-gray-400 ml-2 font-bold">Location</p>
                    <div className="flex gap-2 items-center px-2">
                      <img src="location.svg" alt="location" />
                      <select
                        className="w-fit font-bold cursor-pointer outline-none"
                        name="location"
                        id="location"
                      >
                        <option value="new-york" className="font-bold">
                          New York, USA
                        </option>
                        <option value="london" className="font-bold">
                          London, UK
                        </option>
                        <option value="tokyo" className="font-bold">
                          Tokyo, Japan
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="md:border-l border-gray-300 px-2 md:px-6">
                    <p className="text-gray-400 ml-2 font-bold">
                      Check In & Check Out
                    </p>
                    <div className="flex gap-2 items-center px-2">
                      <img src="calender.svg" alt="calender" />

                      <input
                        className="w-fit font-bold"
                        type="date"
                        placeholder="Select date"
                      />
                    </div>
                  </div>
                  <div className="px-2 lg:px-6 lg:border-l border-gray-300">
                    <p className="text-gray-400 ml-2 font-bold">Guest</p>
                    <div className="flex gap-2 items-center px-2 ">
                      <img src="guest.svg" alt="guest" />
                      <select
                        className="w-fit font-bold cursor-pointer outline-none"
                        name="location"
                        id="location"
                      >
                        <option value="new-york" className="font-bold">
                          2 Adults, 2 Children
                        </option>
                        <option value="london" className="font-bold">
                          2 Adults
                        </option>
                        <option value="tokyo" className="font-bold">
                          1 Adult, 1 Child
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="pl-2 md:pl-6 md:border-l border-gray-300 lg:border-none">
                    <button className="flex gap-2 items-center bg-[#183396] hover:bg-white hover:border hover:border-[#183396] text-white hover:text-[#183396] duration-300 rounded-full px-6 py-3 cursor-pointer">
                      <img src="search.svg" alt="search" />
                      Search
                    </button>
                  </div>
                </div>
              </div>

              {/* All Sponsors */}

              <div className="w-[90%] md:w-[80%] h-fit bg-transparent flex lg:flex-row flex-col gap-16 lg:justify-evenly items-center lg:items-end">
                <div className="text-black text-center md:text-start">
                  <p className="text-[24px] font-bold">Trusted by</p>
                  <div className="text-gray-400 text-[12px]">
                    <p>We are a trusted partner of airlines, payment</p>
                    <p>gateways, and travel services around the world.</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 lg:grid-cols-7 gap-4 items-center">
                  <img src="casa.svg" alt="casa" />
                  <img src="egyptair.svg" alt="egyptair" />
                  <img src="cubana.svg" alt="cubana" />
                  <img src="delta.svg" alt="delta" />
                  <img src="ata.svg" alt="ata" />
                  <img src="westjet.svg" alt="westjet" />
                  <img src="bx.svg" alt="bx" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
