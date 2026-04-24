import { useEffect } from "react";

export default function MoreFeatured() {
  useEffect(() => {
    const swiper2 = new Swiper(".swiper2", {
      slidesPerView: 3,
      spaceBetween: 20,
      loop: false,
      speed: 700,
      grabCursor: true,

      navigation: {
        nextEl: ".next2",
        prevEl: ".prev2",
      },

      slideToClickedSlide: true,

      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });
  }, []);

  return (
    <div>
      <section className="container mx-auto bg-white flex justify-center mt-24">
        <div className="w-[80%] relative">
          <div className="absolute top-53 -left-8 z-20 prev2 rounded-full p-2 bg-gray-300">
            <img src="left.svg" alt="left" />
          </div>

          <div className="mt-16 swiper2 overflow-hidden">
            <div className="swiper-wrapper">
              {/* Slide */}

              <div className="swiper-slide">
                {/* Special Offer Card1 */}
                <div className="text-white bg-[url('special.svg')] bg-contain bg-no-repeat bg-center h-[305px] w-full rounded-[30px] flex flex-col justify-center items-end p-6">
                  <div className="mt-6">
                    <h4 className="text-[24px] font-bold">We Make Every</h4>
                    <h4 className="text-[24px] font-bold">Trips Special</h4>
                  </div>

                  <div className="mt-6">
                    <button className="rounded-full px-8 py-2 bg-[#FAB326] hover:bg-white hover:border hover:border-[#FAB326] text-white hover:text-[#FAB326] duration-300 mt-4">
                      <a href="#">View More{"-> "}</a>
                    </button>
                  </div>
                </div>
              </div>

              <div className="swiper-slide">
                {/* Special Offer Card2 */}
                <div className="text-black bg-[url('buy.svg')] bg-contain bg-no-repeat bg-center h-[305px] w-full rounded-[30px] flex flex-col justify-center items-start p-6">
                  <div className="mt-6">
                    <p className="text-[15px] font-bold">Limited Offers</p>
                    <h4 className="text-[24px] font-bold mt-2">
                      Buy 1, Get 1 Free
                    </h4>
                    <h4 className="text-[24px] font-bold mt-2">Attractions</h4>
                  </div>

                  <div className="mt-2">
                    <button className="rounded-full px-8 py-2 bg-[#FAB326] hover:bg-[#183396] text-white duration-300 mt-4">
                      <a href="#">View More{"-> "}</a>
                    </button>
                  </div>
                </div>
              </div>

              <div className="swiper-slide">
                {/* Special Offer Card3 */}
                <div className="text-black bg-[url('get1.svg')] bg-contain bg-no-repeat bg-center h-[305px] w-full rounded-[30px] flex flex-col justify-center items-start p-6">
                  <div className="mt-6">
                    <p className="text-[15px] font-bold bg-gray-200 w-fit px-2">
                      Limited Offers
                    </p>
                    <h4 className="text-[24px] font-bold bg-gray-200 w-fit px-2 mt-2">
                      Buy 1, Get 1 Free
                    </h4>
                    <h4 className="text-[24px] font-bold bg-gray-200 w-fit px-2 mt-2">
                      Attractions
                    </h4>
                  </div>

                  <div className="mt-2">
                    <button className="rounded-full px-8 py-2 bg-[#FAB326] hover:bg-white hover:border hover:border-[#FAB326] text-white hover:text-[#FAB326] duration-300 mt-4">
                      <a href="#">View More{"-> "}</a>
                    </button>
                  </div>
                </div>
              </div>

              <div className="swiper-slide">
                {/* Special Offer Card4 */}
                <div className="text-white bg-[url('special.svg')] bg-contain bg-no-repeat bg-center h-[305px] w-full rounded-[30px] flex flex-col justify-center items-end p-6">
                  <div className="mt-6">
                    <h4 className="text-[24px] font-bold">We Make Every</h4>
                    <h4 className="text-[24px] font-bold">Trips Special</h4>
                  </div>

                  <div className="mt-6">
                    <button className="rounded-full px-8 py-2 bg-[#FAB326] hover:bg-white hover:border hover:border-[#FAB326] text-white hover:text-[#FAB326] duration-300 mt-4">
                      <a href="#">View More{"-> "}</a>
                    </button>
                  </div>
                </div>
              </div>

              <div className="swiper-slide">
                {/* Special Offer Card5 */}
                <div className="text-black bg-[url('buy.svg')] bg-contain bg-no-repeat bg-center h-[305px] w-full rounded-[30px] flex flex-col justify-center items-start p-6">
                  <div className="mt-6">
                    <p className="text-[15px] font-bold">Limited Offers</p>
                    <h4 className="text-[24px] font-bold mt-2">
                      Buy 1, Get 1 Free
                    </h4>
                    <h4 className="text-[24px] font-bold mt-2">Attractions</h4>
                  </div>

                  <div className="mt-2">
                    <button className="rounded-full px-8 py-2 bg-[#FAB326] hover:bg-[#183396] text-white duration-300 mt-4">
                      <a href="#">View More{"-> "}</a>
                    </button>
                  </div>
                </div>
              </div>

              <div className="swiper-slide">
                {/* Special Offer Card6 */}
                <div className="text-black bg-[url('get1.svg')] bg-contain bg-no-repeat bg-center h-[305px] w-full rounded-[30px] flex flex-col justify-center items-start p-6">
                  <div className="mt-6">
                    <p className="text-[15px] font-bold bg-gray-200 w-fit px-2">
                      Limited Offers
                    </p>
                    <h4 className="text-[24px] font-bold bg-gray-200 w-fit px-2 mt-2">
                      Buy 1, Get 1 Free
                    </h4>
                    <h4 className="text-[24px] font-bold bg-gray-200 w-fit px-2 mt-2">
                      Attractions
                    </h4>
                  </div>

                  <div className="mt-2">
                    <button className="rounded-full px-8 py-2 bg-[#FAB326] hover:bg-white hover:border hover:border-[#FAB326] text-white hover:text-[#FAB326] duration-300 mt-4">
                      <a href="#">View More{"-> "}</a>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-53 -right-8 z-20 next2 rounded-full p-2 bg-gray-300">
            <img src="right2.svg" alt="right" />
          </div>
        </div>
      </section>
    </div>
  );
}
