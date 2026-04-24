export default function BestTravel() {
  return (
    <div>
      <section className="container mx-auto bg-white mt-16 md:mt-24 pb-12">
        <div
          className="mx-4 md:mx-6 bg-[#0640C3] text-white relative 
              flex flex-col gap-6 
              px-6 sm:px-10 md:px-16 lg:px-24 
              py-10 md:py-12 
              overflow-hidden rounded-xl"
        >
          {/* Top Shape */}
          <div className="absolute -top-20 -left-20 w-[300px] md:w-[400px] lg:w-[500px] opacity-30 md:opacity-100 pointer-events-none">
            <img src="eclipsTop.svg" alt="shape" />
          </div>

          {/* Content */}
          <div className="max-w-2xl z-10">
            <h4 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
              Find The Best Travel
            </h4>
            <h4 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
              Deals Instantly With AI!
            </h4>
          </div>

          <div className="max-w-2xl z-10">
            <p className="text-sm md:text-base text-gray-200">
              No more endless searching! Our AI scans thousands of travel
              packages to find you the best deals.
            </p>
            <p className="text-sm md:text-base text-gray-200">
              Whether it’s a budget getaway or a luxury escape, we’ll match you
              with the best deal instantly!
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4 z-10">
            {/* Apple */}
            <button className="rounded-xl bg-white px-5 py-2 w-fit hover:bg-gray-100 transition duration-300 hover:scale-105">
              <a href="#" className="flex gap-3 items-center">
                <img src="iphone.svg" alt="iphone" className="w-5" />
                <div className="border-l border-black pl-2">
                  <p className="text-[10px] text-gray-500">Download on the</p>
                  <p className="text-sm text-black font-semibold">
                    Apple Store
                  </p>
                </div>
              </a>
            </button>

            {/* Playstore */}
            <button className="rounded-xl bg-white px-5 py-2 w-fit hover:bg-gray-100 transition duration-300 hover:scale-105">
              <a href="#" className="flex gap-3 items-center">
                <img src="playstore.svg" alt="playstore" className="w-5" />
                <div className="border-l border-black pl-2">
                  <p className="text-[10px] text-gray-500">Get it on</p>
                  <p className="text-sm text-black font-semibold">
                    Google Play
                  </p>
                </div>
              </a>
            </button>
          </div>

          {/* Bottom Shape */}
          <div className="absolute -bottom-20 -right-20 w-[300px] md:w-[400px] lg:w-[500px] opacity-30 md:opacity-100 pointer-events-none">
            <img src="eclipsBottom.svg" alt="shape" />
          </div>
        </div>
      </section>
    </div>
  );
}
